<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;

// Form Requests
use App\Http\Requests\StoreCardRequest;
use App\Http\Requests\UpdateCardRequest;
// API Resources
use App\Http\Resources\CardResource;
use App\Http\Resources\CardCollection;
// Servicio
use App\Services\CardService;
use App\Exceptions\ForbiddenException;
use App\Exceptions\ProfileNotFoundException;
use Illuminate\Http\Request;

class CardController extends Controller
{

    protected CardService $cardService; // Inyección de dependencia del servicio

    // Inyección de dependencias del CardService
    public function __construct(CardService $cardService)
    {
        $this->cardService = $cardService;
    }

    /**
     * Display a listing of the resource.
     */

    //Mostrar la lista paginada de tarjetas.
    //Se pueden filtrar por campos booleanos 'lost' y 'active'.
    public function index(Request $request)
    {
        // Delegamos la lógica de paginación/filtrado al servicio
        // Pasamos el usuario autenticado para filtrar sus tarjetas
        $cards = $this->cardService->getCards($request, $request->user());

        // Devuelve la colección paginada usando CardCollection
        return response()->json(new CardCollection($cards), 200);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCardRequest $request)
    {
        $validatedData = $request->validated();

        // Delega la creación al servicio
        $card = $this->cardService->createCard($validatedData);

        // Develve el recurso creado usando CardResource
        return response()->json(new CardResource($card), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id)
    {
        // Usa el servicio para obtener la tarjeta o lanza CardNotFoundException (404 JSON)
        $card = $this->cardService->getCardById($id);

        // Devuelve el recurso individual usando CardResource
        return response()->json(new CardResource($card), 200);
    }

    /**
     * Update the specified resource in storage.
     */

    public function update(UpdateCardRequest $request, int $card)
    {
        $validatedData = $request->validated();
        // Delega la actualización al servicio
        $card = $this->cardService->updateCard($card, $validatedData);
        // Devuelve el recurso actualizado usando CardResource
        return response()->json(new CardResource($card), 200);
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id, CardService $service)
    {
        $service->destroyById($id);
        return response()->json(null, 200);
    }

    public function myCards(Request $request)
    {
        $cards = $this->cardService->getMyCards($request->user(), $request);
        return response()->json(new CardCollection($cards));
    }

    public function updateMyCard(UpdateCardRequest $request, int $id)
    {
        $card = $this->cardService->updateMyCard(
            $request->user(),
            $id,
            $request->validated()
        );

        return response()->json(new CardResource($card), 200);
    }
}
