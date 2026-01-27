<?php

namespace App\Services;

use App\Models\Card;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use App\Exceptions\CardNotFoundException;
use App\Exceptions\ProfileNotAssignedException;
use App\Exceptions\ForbiddenException;

/**
 * Clase de servicio para manejar la lógica de negocio de las Tarjetas (Cards).
 */
class CardService
{
    /**
     * Obtiene una tarjeta por su ID, lanzando una excepción si no existe.
     * * @param int $cardId ID de la tarjeta a buscar.
     * @return Card
     * @throws CardNotFoundException
     */
    public function getCardById(int $cardId): Card
    {
        $card = Card::find($cardId);

        if (!$card) {
            // Lanza tu excepción personalizada con el ID para el mensaje
            throw new CardNotFoundException("La tarjeta con ID '{$cardId}' no fue encontrada.", $cardId);
        }

        return $card;
    }

    /**
     * Obtiene una lista paginada de tarjetas del usuario autenticado, aplicando filtros e includes.
     */
    public function getCards(Request $request, ?User $user = null): LengthAwarePaginator
    {
        $minPerPage = 10;
        $maxPerPage = 50;
        $query = Card::query();

        // Filtrar por usuario autenticado si está disponible
        if ($user && $user->profile) {
            $query->where('id_profile', $user->profile->id);
        }

        // Filtro por booleanos
        if ($request->filled('lost')) {
            $query->where('lost', filter_var($request->query('lost'), FILTER_VALIDATE_BOOLEAN));
        }
        if ($request->filled('active')) {
            $query->where('active', filter_var($request->query('active'), FILTER_VALIDATE_BOOLEAN));
        }

        // Includes para las relaciones con perfil
        if ($request->filled('includes')) {
            $includes = explode(',', $request->query('includes'));
            $query->with($includes);
        }

        // ORDEN, por defecto por id asc
        $sort = strtolower($request->query('sort', 'id'));
        $order = strtolower($request->query('order', 'asc'));

        // Validar columnas
        if (!in_array($sort, ['id', 'lost', 'active'])) {
            $sort = 'id';
        }

        // Validar orden
        if (!in_array($order, ['asc', 'desc'])) {
            $order = 'asc';
        }

        $query->orderBy($sort, $order);

        // Paginación
        $perPage = max($minPerPage, min((int)$request->query('perPage', $minPerPage), $maxPerPage));
        $page = max(1, (int)$request->query('page', 1));

        return $query->paginate($perPage, ['*'], 'page', $page);
    }

    /**
     * Crea una nueva tarjeta.
     *
     * @param array $validatedData Datos validados (lost, active, id_profile).
     * @return Card
     */
    public function createCard(array $validatedData): Card
    {
        return Card::create($validatedData);
    }

    /**
     * Actualiza una tarjeta existente.
     *
     * @param Card $card Instancia de la tarjeta a actualizar.
     * @param array $validatedData Datos validados para actualizar.
     * @return Card
     */
    public function updateCard(int $id, array $validatedData): Card
    {
        $card = $this->getCardById($id);

        $card->update($validatedData);
        return $card;
    }

    /**
     * Elimina una tarjeta.
     *
     * @param Card $card Instancia de la tarjeta a eliminar.
     * @return void
     */
    public function deleteCard(int $id): void
    {
        // Usa el método para obtener la tarjeta o lanzar la excepción
        $card = $this->getCardById($id);
        $card->delete();
    }

    public function destroyById(int $id): void
    {
        $card = $this->getCardById($id); // Usa el método para obtener la tarjeta o lanzar la excepción
        $card->delete();
    }

    public function getMyCards(User $user, Request $request)
    {
        if (!$user->profile) throw new ProfileNotAssignedException();

        $request->merge(['id_profile' => $user->profile->id]);
        return $this->getCards($request);
    }

    public function updateMyCard(User $user, int $cardId, array $validatedData): Card
    {
        if (!$user->profile) throw new ProfileNotAssignedException();

        $card = $this->getCardById($cardId);

        if ($card->profile_id != $user->profile->id) {
            throw new ForbiddenException('No tienes permiso para actualizar esta tarjeta');
        }

        $updatedCard = $this->updateCard($cardId, $validatedData);

        LogService::createLog('Tarjeta actualizada', $user->profile->id);

        return $updatedCard;
    }
}
