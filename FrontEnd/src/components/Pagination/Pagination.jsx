import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";


// I make a button default to not repat code twice cus it has a lot of styles
const PaginationButton = ({ onClick, disabled, children }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`py-0.5 px-2 rounded-(--radius-button) transition-transform duration-200 ${
        !disabled
          ? "bg-(--color-primary) dark:bg-white cursor-pointer hover:scale-120 hover:-translate-y-0.5"
          : "bg-(--color-text-secondary) opacity-50"
      }`}
    >
      {children}
    </button>
  );
};

const Pagination = ({ page, onNext, onPrevious }) => {
  return (
    <div className="flex flex-row gap-5 items-center w-auto">
      {/* Previous */}
      <PaginationButton onClick={onPrevious} disabled={!onPrevious}>
        <ChevronLeftIcon />
      </PaginationButton>

      {/* Actual page text */}
      <p className="text-sm text-gray-600 dark:text-gray-400">Página {page}</p>

      {/* Next */}
      <PaginationButton onClick={onNext} disabled={!onNext}>
        <ChevronRightIcon />
      </PaginationButton>
    </div>
  );
};

export default Pagination;
