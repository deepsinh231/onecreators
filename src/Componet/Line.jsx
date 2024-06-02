
export default function Line({
    className = "py-4"
}) {
    return (
        <div className={`${className}`}>
            <p style={{ height: "0.1px" }} className="bg-[#D7D7D7] w-full"></p>
        </div>
    )
}
