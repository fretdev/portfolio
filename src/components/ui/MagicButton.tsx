export const MagicButton = ({
    title,
    icon,
    position,
    handleClick,
    otherClasses
  }:{
    title:string; 
    icon:React.ReactNode;
    position:string;
    handleClick?: () =>void;
    otherClasses?:string;}) =>{
    return (
      <button type="button" className="group relative inline-flex h-12 w-full overflow-hidden rounded-lg p-px focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background" onClick={handleClick}>
            <span className="absolute inset-0 bg-accent transition-colors duration-200 group-hover:bg-accent-hover" />
            <span className={`relative inline-flex h-full w-full cursor-pointer items-center justify-center rounded-[7px] bg-black-100 px-7 text-sm font-medium text-white gap-2 transition-colors duration-200 hover:bg-elevated ${otherClasses}`}>
                {position === 'left' && icon}
                {title}
                {position === 'right' && icon}
            </span>
      </button>
    )
}