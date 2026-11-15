import { Icon } from "./ui";

export default function Logos() {
  return (
    <div className="border-y-[0.8px] border-[#f1f5f9] bg-white p-8 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
      <ul className="mx-auto flex w-full max-w-[1152px] flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-85 md:justify-between">
        <li>
          <Icon src="logos/google.svg" size={[70.95, 24]} alt="Google" />
        </li>
        <li className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-[#0052cc] p-1 shadow-[0_1px_1.5px_rgba(0,0,0,0.1)]">
            <span className="flex size-5 items-start justify-center gap-1">
              <span className="h-4 w-2 rounded-sm bg-white" />
              <span className="h-2.5 w-2 rounded-sm bg-white" />
            </span>
          </span>
          <span className="font-outfit text-xl font-extrabold leading-7 tracking-[-0.5px] text-[#0052cc]">Trello</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="flex gap-1">
            <span className="size-2.5 rounded-full bg-[#ff3d57]" />
            <span className="size-2.5 rounded-full bg-[#fc0]" />
            <span className="size-2.5 rounded-full bg-[#00c875]" />
          </span>
          <span className="font-outfit text-lg font-bold leading-7 tracking-[-0.45px] text-[#1d293d]">
            monday<span className="font-normal text-[#62748e]">.com</span>
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded border-[1.6px] border-[#0f172b] font-serif text-sm font-black leading-5 text-[#0f172b]">
            N
          </span>
          <span className="font-outfit text-xl font-bold leading-7 tracking-[-0.5px] text-[#0f172b]">Notion</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="grid size-6 grid-cols-[11px_11px] grid-rows-[11px_11px] gap-0.5">
            <span className="size-2.5 rounded-full bg-[#36c5f0]" />
            <span className="size-2.5 rounded-full bg-[#2eb67d]" />
            <span className="size-2.5 rounded-full bg-[#e01e5a]" />
            <span className="size-2.5 rounded-full bg-[#ecb22e]" />
          </span>
          <span className="font-outfit text-xl font-extrabold leading-7 tracking-[-0.5px] text-[#0f172b]">slack</span>
        </li>
      </ul>
    </div>
  );
}
