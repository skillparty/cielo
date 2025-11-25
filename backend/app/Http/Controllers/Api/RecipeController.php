<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Recipe;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class RecipeController extends Controller
{
    /**
     * Display a listing of recipes
     */
    public function index(Request $request): JsonResponse
    {
        $query = Recipe::with(['category', 'media', 'products'])
            ->published()
            ->orderBy('created_at', 'desc');

        // Filter by category
        if ($request->has('category_id') && $request->category_id !== 'all') {
            $query->where('category_id', $request->category_id);
        }

        // Filter by difficulty
        if ($request->has('difficulty')) {
            $query->byDifficulty($request->difficulty);
        }

        // Search by title or summary
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('summary', 'like', "%{$search}%");
            });
        }

        // Sort options
        switch ($request->get('sort', 'newest')) {
            case 'title':
                $query->orderBy('title', 'asc');
                break;
            case 'difficulty':
                $query->orderBy('difficulty_level', 'asc');
                break;
            case 'time':
                $query->orderByRaw('(prep_time_minutes + cook_time_minutes) asc');
                break;
            default:
                $query->orderBy('created_at', 'desc');
                break;
        }

        $recipes = $query->paginate($request->get('per_page', 12));

        return response()->json([
            'data' => $recipes->items(),
            'meta' => [
                'current_page' => $recipes->currentPage(),
                'last_page' => $recipes->lastPage(),
                'per_page' => $recipes->perPage(),
                'total' => $recipes->total(),
            ]
        ]);
    }

    /**
     * Display the specified recipe
     */
    public function show(string $id): JsonResponse
    {
        $recipe = Recipe::with(['category', 'media', 'products.media', 'products.category'])
            ->published()
            ->findOrFail($id);

        return response()->json(['data' => $recipe]);
    }

    /**
     * Get featured recipes
     */
    public function featured(): JsonResponse
    {
        $recipes = Recipe::with(['category', 'media'])
            ->published()
            ->limit(6)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json(['data' => $recipes]);
    }

    /**
     * Get recipes by difficulty
     */
    public function byDifficulty(string $difficulty): JsonResponse
    {
        $recipes = Recipe::with(['category', 'media'])
            ->published()
            ->byDifficulty($difficulty)
            ->orderBy('title')
            ->paginate(12);

        return response()->json([
            'data' => $recipes->items(),
            'meta' => [
                'current_page' => $recipes->currentPage(),
                'last_page' => $recipes->lastPage(),
                'per_page' => $recipes->perPage(),
                'total' => $recipes->total(),
            ]
        ]);
    }

    /**
     * Get all recipes for admin (including unpublished)
     */
    public function adminIndex(Request $request): JsonResponse
    {
        $query = Recipe::with(['category', 'media', 'products'])
            ->orderBy('created_at', 'desc');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('summary', 'like', "%{$search}%");
            });
        }

        $recipes = $query->paginate($request->get('per_page', 50));

        return response()->json([
            'data' => $recipes->items(),
            'meta' => [
                'current_page' => $recipes->currentPage(),
                'last_page' => $recipes->lastPage(),
                'per_page' => $recipes->perPage(),
                'total' => $recipes->total(),
            ]
        ]);
    }

    /**
     * Store a newly created recipe
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'summary' => 'nullable|string',
            'instructions' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            'prep_time_minutes' => 'nullable|integer|min:0',
            'cook_time_minutes' => 'nullable|integer|min:0',
            'difficulty_level' => 'nullable|integer|min:1|max:3',
            'servings' => 'nullable|integer|min:1',
            'video_url' => 'nullable|url',
            'is_published' => 'boolean',
            'image' => 'nullable|image|max:5120',
            'products' => 'nullable|array',
            'products.*.id' => 'required_with:products|exists:products,id',
            'products.*.quantity' => 'nullable|numeric|min:0',
            'products.*.unit' => 'nullable|string|max:30',
            'products.*.is_optional' => 'nullable|boolean',
        ]);

        try {
            DB::beginTransaction();

            $recipe = Recipe::create([
                'title' => $validated['title'],
                'slug' => Str::slug($validated['title']) . '-' . Str::random(6),
                'subtitle' => $validated['subtitle'] ?? null,
                'summary' => $validated['summary'] ?? null,
                'instructions' => $validated['instructions'] ?? null,
                'category_id' => $validated['category_id'] ?? null,
                'prep_time_minutes' => $validated['prep_time_minutes'] ?? 0,
                'cook_time_minutes' => $validated['cook_time_minutes'] ?? 0,
                'difficulty_level' => $validated['difficulty_level'] ?? 1,
                'servings' => $validated['servings'] ?? 4,
                'video_url' => $validated['video_url'] ?? null,
                'is_published' => $validated['is_published'] ?? false,
                'published_at' => ($validated['is_published'] ?? false) ? now() : null,
            ]);

            // Handle image upload
            if ($request->hasFile('image')) {
                $recipe->addMediaFromRequest('image')->toMediaCollection('cover');
            }

            // Sync products
            if (!empty($validated['products'])) {
                $this->syncProducts($recipe, $validated['products']);
            }

            DB::commit();

            return response()->json([
                'message' => 'Receta creada exitosamente',
                'data' => $recipe->load(['category', 'media', 'products'])
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Error al crear la receta', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified recipe
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $recipe = Recipe::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'summary' => 'nullable|string',
            'instructions' => 'nullable|string',
            'category_id' => 'nullable|exists:categories,id',
            'prep_time_minutes' => 'nullable|integer|min:0',
            'cook_time_minutes' => 'nullable|integer|min:0',
            'difficulty_level' => 'nullable|integer|min:1|max:3',
            'servings' => 'nullable|integer|min:1',
            'video_url' => 'nullable|url',
            'is_published' => 'boolean',
            'image' => 'nullable|image|max:5120',
            'products' => 'nullable|array',
            'products.*.id' => 'required_with:products|exists:products,id',
            'products.*.quantity' => 'nullable|numeric|min:0',
            'products.*.unit' => 'nullable|string|max:30',
            'products.*.is_optional' => 'nullable|boolean',
        ]);

        try {
            DB::beginTransaction();

            $recipe->update([
                'title' => $validated['title'],
                'subtitle' => $validated['subtitle'] ?? null,
                'summary' => $validated['summary'] ?? null,
                'instructions' => $validated['instructions'] ?? null,
                'category_id' => $validated['category_id'] ?? null,
                'prep_time_minutes' => $validated['prep_time_minutes'] ?? 0,
                'cook_time_minutes' => $validated['cook_time_minutes'] ?? 0,
                'difficulty_level' => $validated['difficulty_level'] ?? 1,
                'servings' => $validated['servings'] ?? 4,
                'video_url' => $validated['video_url'] ?? null,
                'is_published' => $validated['is_published'] ?? false,
                'published_at' => ($validated['is_published'] ?? false) && !$recipe->published_at ? now() : $recipe->published_at,
            ]);

            // Handle image upload
            if ($request->hasFile('image')) {
                $recipe->clearMediaCollection('cover');
                $recipe->addMediaFromRequest('image')->toMediaCollection('cover');
            }

            // Sync products
            if (isset($validated['products'])) {
                $this->syncProducts($recipe, $validated['products']);
            }

            DB::commit();

            return response()->json([
                'message' => 'Receta actualizada exitosamente',
                'data' => $recipe->fresh()->load(['category', 'media', 'products'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Error al actualizar la receta', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified recipe
     */
    public function destroy(string $id): JsonResponse
    {
        $recipe = Recipe::findOrFail($id);
        $recipe->delete();

        return response()->json(['message' => 'Receta eliminada exitosamente']);
    }

    /**
     * Sync products to a recipe
     */
    private function syncProducts(Recipe $recipe, array $products): void
    {
        $syncData = [];
        foreach ($products as $index => $product) {
            $syncData[$product['id']] = [
                'quantity' => $product['quantity'] ?? 1,
                'unit' => $product['unit'] ?? 'unidad',
                'is_optional' => $product['is_optional'] ?? false,
                'display_order' => $index,
            ];
        }
        $recipe->products()->sync($syncData);
    }
}
