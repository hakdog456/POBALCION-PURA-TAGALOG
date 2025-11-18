import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api"
import { useDebugValue, useState } from "react";

// MAP SNIP COMPONENT
function ContactMap(props) {

    // VARIABLES
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const center = {
        lat: props.mapLocation?.latitude, 
        lng: props.mapLocation?.longitude
    }
    const containerStyle = {
        width: "100%",
        height: "100%"
    }


    const {isLoaded} = useJsApiLoader({
        googleMapsApiKey: apiKey
    })

    // If map is not yet loaded
    if (!isLoaded) {
        return(
            <div>
                Loading... Map
            </div>
        )
    }

    // RETURN
    return(
        <GoogleMap
            center={center}
            zoom={15}
            mapContainerStyle={containerStyle}
            options={{
                disableDefaultUI: true,   // removes all default buttons (zoom, map type, etc.)
                draggable: false,          // prevents moving the map
                zoomControl: false,        // explicitly disables zoom control if you want
                scrollwheel: false,        // prevents zooming with scroll
                keyboardShortcuts: false,  // disables keyboard interactions
                gestureHandling: "none",   // disables touch gestures on mobile
            }}
            >
            

            <Marker position={center} ></Marker>

        </GoogleMap>
    )

}

// REMARK COMPONENT
function Remark(props){
    
    return(
        <div className="remark">
            <div className="remarkHeading">
                <div className="remarkProf"></div>
                <div className="remarkDetails">
                    <p className="remarkSenderName" >{props.remarkSenderName}</p>
                    <p className="remarkDate" >{
                        props.remarkDate.toLocaleString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true
                        })
                    }</p>
                </div>
            </div>

            <div className="remarkContent">
                <p>{props.remarkContent}</p>
            </div>
        </div>
    )
}

// MAIN COMPONENT
function AddContact(props) {
    
    // STATES
    const [contName, setContName] = useState("");
    const [contAddress, setContAddress] = useState("");
    const [contAge, setContAge] = useState("");
    const [contGender, setContGender] = useState("");
    const [contHandler, setContHandler] = useState("default"); //No Handlers Yet
    const [contNumber, setContNumber] = useState("");
    const [contLocation, setContLocation] = useState(props?.mapLocation)
    const [contRemarks, setContRemarks] = useState([])
    

    return(
        <div className="addContactDrawer" >

            {/* HEADING */}
            <div className="addContactHeading" >
                <p className="addContactHeadingText" >Add Contact</p>
                <img className="addContactBackBtn" onClick={() => {
                    props.setShowAddContactView(false)
                    props.setCaptureLocationMode(false)
                }} src="src\assets\backBTn.svg" alt="" />
            </div>

            {/* FORM */}
            <div className="form">

                <div className="question">
                    <h3 className="questionTitle" >Name</h3>
                    <input type="text" value={contName} onChange={e => {setContName(e.target.value)}} className="answerInput" />
                </div>

                <div className="doubleQuestion">

                    <div className="question">
                        <h3 className="questionTitle" >Age</h3>
                        <input type="number" value={contAge} onChange={e => {setContAge(e.target.value)}} className="answerInput" />
                    </div>

                    <div className="question">
                        <h3 className="questionTitle" >Gender</h3>
                        <input type="text" value={contGender} onChange={e => {setContGender(e.target.value)}} className="answerInput" />
                    </div>

                </div>

                <div className="question">
                    <h3 className="questionTitle" >Number</h3>
                    <input type="number" value={contAddress} onChange={e => {setContAddress(e.target.value)}} className="answerInput" />
                </div>

                <div className="question">
                    <h3 className="questionTitle" >Address</h3>
                    <input type="text" value={contAddress} onChange={e => {setContAddress(e.target.value)}} className="answerInput" />
                </div>

                <div className="question">
                    <h3 className="questionTitle" >Location</h3>
                    <div className="addContactMapCon" >
                        {/* Map Snip */}
                        {props.mapLocation && (
                            <ContactMap mapLocation={props.mapLocation} ></ContactMap>
                        )}

                        {!props.mapLocation && (
                            <div className="mapNoLoc" >
                                <p className="mapNoLocText" >Please select a location...</p>
                            </div>
                        )}
                        
                        <button className="editLocBtn" onClick={props.goToMapView} >Edit Location</button>
                    </div>
                    {/* <input type="text" className="answerInput" value={props.mapLocation?.latitude + ", " + props.mapLocation?.longitude} /> */}
                </div>

                <div className="remarks">
                    <h3 className="questionTitle" >Remarks</h3>
                    
                    <div className="addContRemarksCon">
                        {/* If there are already remarks */}
                        {props.remarksList.length > 0 && (
                            <div className="addContRemarksList">
                                {props.remarksList.map((remark) => {
                                    return(
                                        <Remark
                                            remarkSenderName={remark.remarkSenderName}
                                            remarkDate={remark.remarkDate}
                                            remarkContent={remark.remarkContent}
                                        ></Remark>
                                        
                                    )
                                })}
                            </div>
                        )}

                        {props.remarksList.length < 1 && (
                            <div className="noRemarks" >
                                <p className="noRemarksText" >Add a remark...</p>
                            </div>
                        )}
                        

                        <button onClick={() => {
                                props.setShowAddRemarkView(true)
                                if (contName){
                                    props.setRemarkDisplayName(contName)
                                }
                                else{
                                    props.setRemarkDisplayName("A New Contact")
                                }
                            }} className="addRemarksBtn" >Add Remarks</button>
                    </div>
                </div>

                <button className="confirmAddContactBtn" onClick={() => {
                    props.setCaptureLocationMode(false)
                }} >Confirm and Add Contact</button>

                
            </div>
            
            
        </div>

    )

}

export default AddContact