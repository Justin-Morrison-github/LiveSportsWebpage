export default function ContentPane({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full flex-1 border p-4 bg-[#1c1c1c]">
            {children}
        </div>
    )
}