import clsx from "clsx"

const CategoryBtn = ({name, isActive, onClick}) => {
  return (
    <button 
        onClick={onClick}
        className={clsx("text-sm px-5 py-2.5 rounded-2xl cursor-pointer transition-all duration-200",
            isActive ? "bg-black text-white" : "bg-secondary hover:bg-primary-hover/15 hover:text-primary-hover"
        )}
    >
        {name}
    </button>    
  )
}

export default CategoryBtn