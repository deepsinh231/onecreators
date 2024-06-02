
export default function IconHover() {
    return (
        <div className='flex w-[32px]  relative mr-1'>
            <img loading="lazy" src={window.location.origin + "/Icon/Icons-01.svg"} className='Icons-01' alt="Icon" />
            <img loading="lazy" src={window.location.origin + "/Icon/Icons-02.svg"} alt="Icon" className='absolute arrow' />
        </div>
    )
}
