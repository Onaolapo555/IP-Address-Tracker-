import btnimg from "../images/icon-arrow.svg"
import { mockIpData } from "./mockData"
import InfoCards from "./components/InfoCards"
import { useState, useEffect } from "react"
// import Header from "./components/Header"
import MapView from "./components/MapView"

export default function App()  {

    const [data, setData] = useState(mockIpData[0]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const API_KEY = "at_u0303KGlyCamSdjP7B5k1pCHYFXmQ";


    const fetchIpData = async (searchParam = "") => {
        setLoading(true);
        setError("");

        // If it's an IP address or domain, attach the right query parameter
        let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}`;
        if (searchParam) {
            // Simple check to see if it's a domain name instead of an IP
            const isDomain = /[a-zA-Z]/.test(searchParam);
            url += isDomain ? `&domain=${searchParam.trim()}` : `&ipAddress=${searchParam.trim()}`;
        }

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error("Something went wrong. Please check the IP address.");
            }
            const result = await response.json();
            setData(result);
        } catch (err) {
            setError(err.message || "Failed to fetch location data.");
        } finally {
            setLoading(false);
        }
    };

    // Automatically load the visitor's current public IP when the app first opens
    useEffect(() => {
        fetchIpData();
    }, []);

    const handleSearch = (ip) => {
        if (!ip) return;
        fetchIpData(ip);
    };

        return(
            <>
        <div className="min-h-screen relative">
            {/* Simple Loading State Overlay */}
            {loading && (
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-9999 text-sm animate-pulse">
                    Locating...
                </div>
            )}

            {/* Error Message Alert */}
            {error && (
                <div className="absolute top-0 left-0 w-full bg-red-500 text-white text-center py-2 z-9999 text-sm font-medium">
                    {error}
                </div>
            )}

            <Body 
                onSearch={handleSearch}
                data={data}
                />
        </div>
                </>
    )
}

function Body({ onSearch, data }) {
    const lat = data?.location?.lat;
    const lng = data?.location?.lng;

    // Track whether the user is actively interacting with the map
    const [isMapFocused, setIsMapFocused] = useState(false);

    return (
        <div className="m-auto flex flex-col min-h-screen w-full">
            {/* Upper Section */}
            {/* We dynamically lower this section's z-index if the map is focused */}
            <div 
                className={`hero-bg bg-no-repeat bg-cover w-full h-70 relative transition-all duration-300 ${
                    isMapFocused ? "z-10" : "z-40"
                }`}
            >
                <Header 
                    onSearch={onSearch}
                    data={data}
                    isMapFocused={isMapFocused} // Pass down to manage visibility states if needed
                />
            </div>
            
            {/* Map Wrapper Section */}
            {/* Mouse and click listeners toggle the layer precedence */}
            <div 
                onMouseEnter={() => setIsMapFocused(true)}
                onMouseLeave={() => setIsMapFocused(false)}
                onClick={() => setIsMapFocused(true)}
                className={`relative w-full h-137.5 min-h-137.5 bg-neutral-900 transition-all duration-300 ${
                    isMapFocused ? "z-50 -mt-20" : "z-10"
                }`}
            >
                {lat && lng ? (
                    <MapView lat={lat} lng={lng} />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-500 font-medium">
                        Loading Map Stream...
                    </div>
                )}
            </div>

            {/* Global click catcher: clicking outside the map resets focus back to cards */}
            {isMapFocused && (
                <div 
                    onClick={() => setIsMapFocused(false)} 
                    className="fixed inset-0 z-20 bg-transparent"
                />
            )}
        </div>
    );
}

// function Body({ onSearch, data}) {
//     // Safely extract coordinates depending on your mockData structure
//     const lat = data?.location?.lat;
//     const lng = data?.location?.lng;

//     return(
//         <div className="m-auto flex flex-col min-h-screen w-full">
//             <div className="hero-bg bg-no-repeat bg-cover w-full h-70 relative z-40">
//                 <Header 
//                     onSearch={onSearch}
//                     data={data}
//                 />
//             </div>
//             {/* <div className="relative z-10 w-full h-137.5 min-h-125 bg-neutral-900"> */}
//                 <div className="relative z-10 w-full h-137.5 fle bg-neutral-900">
//                 {/* Only render the map once data has loaded successfully */}
//                 {lat && lng ? (
//                     <MapView lat={lat} lng={lng} />
//                 ) : (
//                     <div className="w-full h-full flex items-center justify-center text-zinc-500 font-medium">
//                         Loading Map Stream...
//                     </div>
//                 )}
//             </div>
//         </div>
//     )
// }

function Header({ onSearch, data}) {
    return(
        <div>
        <div className="">
            <h2 className="text-center mt-4 xl:mt-8 text-white text-2xl font-semibold">IP Address Tracker
            </h2>
        </div>
        <div>
            <Search
            onSearch = {onSearch}/>
            <InfoCards 
            data = {data}/>
        </div>
        </div>
    )
}



function Search({ onSearch }) {

    const [input, setInput] = useState("")

    return(
        <div className="">

            {/* Search input  */}
        <div className="mt-7  relative m-auto w-[85%] max-w-xl  ">
            <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className=" bg-white m-auto border-none flex w-full px-2 py-4 rounded-2xl focus:outline-none focus: ring-2  focus:ring-blue-300 "
            type="search" 
            placeholder="192.212.174.101"
            />
            <button 
            className=" absolute w-14 h-full right-0 top-2 bg-black -translate-y-2 rounded-r-2xl cursor-pointer"
            onClick={() => onSearch(input)}>
                <img className="w-4 h-4 flex items-center m-auto" src={btnimg} alt="btn-img" />
            </button>
        </div>
            </div>
    )
}