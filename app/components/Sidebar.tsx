import { SidebarProps } from '../types/sidebar';

export default function Sidebar({
  grouped,
  selected,
  toggleType,
  resetTypes,
  total,
}: SidebarProps) {
  return (
    <div className="p-4 w-full">
      <h2 className="text-2xl font-semibold  mb-4 text-gray-700">Напрями діяльності</h2>
      <label className="flex items-center gap-3 mb-4 cursor-pointer">
        <input
          type="checkbox"
          checked={selected.length === 0}
          onChange={resetTypes}
          className="w-5 h-5 border-2 border-black appearance-none checked:bg-white checked:border-black relative
          before:content-[''] before:absolute before:top-[2px] before:left-[6px]
          before:w-[6px] before:h-[10px] before:border-black before:border-r-2 before:border-b-2 before:rotate-45
          before:opacity-0 checked:before:opacity-100"
        />
        <span className="text-sm text-gray-900 font-medium">
          Всі <span className="text-gray-500">({total})</span>
        </span>
      </label>
      <div className="space-y-4">
        {Object.entries(grouped).map(([title, count]) => {
          const isActive = selected.includes(title);

          return (
            <label key={title} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={() => toggleType(title)}
                className="w-5 h-5 border-2 border-black appearance-none checked:bg-white checked:border-black relative
                before:content-[''] before:absolute before:top-[2px] before:left-[6px]
                before:w-[6px] before:h-[10px] before:border-black before:border-r-2 before:border-b-2 before:rotate-45
                before:opacity-0 checked:before:opacity-100"
              />
              <span className={`text-sm ${isActive ? 'text-black font-medium' : 'text-gray-800'}`}>
                {title} <span className="text-gray-500">({count})</span>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
