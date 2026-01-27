import { useState, useEffect, useCallback } from "react";
import Card from "@components/Cards/Card";
import List from "@components/Lists/List";
import Pagination from "@components/Pagination/Pagination";
import { useApi } from "@hooks/useApi";

import HistoryIcon from "@mui/icons-material/History";
import CircularProgress from "@mui/material/CircularProgress";
import SearchBar from "../Lists/SearchBar";

const ITEMS_PER_PAGE = 10;

const HistoryCard = () => {
  const { apiCall, loading } = useApi();

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  // Get data from the API
  const fetchHistory = useCallback(
    async (currentPage = 1, search = "") => {
      try {
        const endpoint = `/log?perPage=${ITEMS_PER_PAGE}&page=${currentPage}&sort=date&order=desc${search ? `&search=${search}` : ""}`;
        const data = await apiCall(endpoint, { method: "GET" });

        // Items for itemList
        const items = (data.data || []).map((item) => ({
          id: item.id,
          name: item.action,
          date: new Date(item.date).toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "short",
          }),
        }));

        setItems(items);
        setTotalPages(data.meta?.last_page || 1);
        setPage(data.meta?.current_page || 1);
        console.log("Historial API: ", data);
      } catch (error) {
        console.error("Error al cargar el historial: ", error);
        setItems([]);
      }
    },
    [apiCall],
  );

  // Firts fetch
  useEffect(() => {
    fetchHistory(1, "");
  }, [fetchHistory]);

  // Search
  const handleSearch = useCallback(
    (input) => {
      setSearchTerm(input);
      fetchHistory(1, input);
    },
    [fetchHistory],
  );

  // Pagination
  const handleNextPage = useCallback(() => {
    if (page < totalPages) {
      const nextPage = page + 1;
      fetchHistory(nextPage, searchTerm);
    }
  }, [page, totalPages, searchTerm, fetchHistory]);

  const handlePreviousPage = useCallback(() => {
    if (page > 1) {
      const prevPage = page - 1;
      fetchHistory(prevPage, searchTerm);
    }
  }, [page, searchTerm, fetchHistory]);

  // Delete item
  const handleDelete = useCallback(
    async (id) => {
      try {
        await apiCall(`/log/${id}`, { method: "DELETE" });
        fetchHistory(page, searchTerm);
      } catch (error) {
        console.error("Error al eliminar el elemento:", error);
      }
    },
    [apiCall, page, searchTerm, fetchHistory],
  );

  return (
    <Card title="Historial" icon={<HistoryIcon />}>
      <SearchBar onSearch={handleSearch} placeholder="Buscar en el historial" />

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <CircularProgress sx={{ color: "var(--color-accent)" }} />
        </div>
      ) : items.length > 0 ? (
        <>
          <List items={items} onDelete={handleDelete} />
          <Pagination
            page={page}
            onNext={page < totalPages ? handleNextPage : null}
            onPrevious={page > 1 ? handlePreviousPage : null}
          />
        </>
      ) : (
        <p className="text-center text-(--color-text-secondary)">
          Nada que mostrar
        </p>
      )}
    </Card>
  );
};

export default HistoryCard;
