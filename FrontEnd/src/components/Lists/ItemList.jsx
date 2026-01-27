import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import Button from "@components/Buttons/Button";
import { useAlert } from '../../contexts/AlertContext';

const ItemList = ({ name, date, onDelete, showDelete = true }) => {

  // For alert management
    const { showAlert } = useAlert();
  
    // Función de prueba para mostrar la alerta
    const handleLogoutAlert = async () => {
      const confirmed = await showAlert({
        title: `¿Está seguro de eliminar ${name}?`,
        message: "Puede no volver a recuperarlo",
      });
      if(confirmed) onDelete();
    };

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      {/* Texts */}
      <div className="flex flex-row gap-4">
        {/* Name */}
        <p className="text-(--color-text) font-family-body text-(length:--font-size-base)">
          {name}
        </p>
        {/* Date */}
        {date && (
          <p className="text-(--color-text-secondary) font-family-body text-(length:--font-size-base)">
            {date}
          </p>
        )}
      </div>

      {/* Delete Button */}
      {showDelete && (
        <Button
          ariaLabel={`Eliminar ${name}`}
          onClick={handleLogoutAlert}
          className="py-1 px-3 rounded-(--radius-button) bg-(--button-delete-bg) cursor-pointer transition-transform duration-200 hover:scale-120 hover:-translate-y-0.5"
        >
          <DeleteOutlineIcon
            className="text-(--color-text) dark:text-black"
            fontSize="small"
          />
        </Button>
      )}
    </div>
  );
};

export default ItemList;
