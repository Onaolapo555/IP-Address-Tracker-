

function InfoCards({data}) {

    return(
        <div>
             <div className="mt-5 md:mt-15 bg-white m-auto w-[85%] rounded-2xl shadow-2xl ">

            <div className="p-4 md:p-10 flex flex-col gap-4 md:flex-row xl:items-center md:justify-center md:gap-10 xl:gap-30">
            <div className="text-sm text-gray-600 text-center font-semibold">
                IP ADDRESS
                <h3 className="text-black text-xl font-semibold m-1">{data.ip}</h3>
            </div>
            <div className="text-sm text-gray-600 text-center font-semibold">
                LOCATION
                <h3 className="text-black text-xl font-semibold m-1">{data.location.city}, {data.location.region}</h3>
            </div>
            <div className="text-sm text-gray-600 text-center font-semibold">
                TIMEZONE
                <h3 className="text-black text-xl font-semibold m-1">{data.location.timezone}</h3>
            </div>
            <div className="text-sm text-gray-600 text-center font-semibold">
                ISP
                <h3 className="text-black text-xl font-semibold m-1">{data.isp}</h3>
            </div>
            </div>
        </div>
        </div>
    )
}

export default InfoCards;