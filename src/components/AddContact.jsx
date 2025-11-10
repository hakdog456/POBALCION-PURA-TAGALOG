import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api"
import { useState } from "react";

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
            mapContainerStyle={containerStyle}>
            
            <Marker position={center} ></Marker>

        </GoogleMap>
    )

}

// MAIN COMPONENT
function AddContact(props) {
    
    // STATES
    const [contName, setContName] = useState("");
    const [contAddress, setContAddress] = useState("");
    const [contAge, setContAge] = useState("");
    const [contGender, setContGender] = useState("");
    const [contHandler, setContHandler] = useState("");
    const [contNumber, setContNumber] = useState("");
    const [contLocation, setContLocation] = useState(props?.mapLocation)
    const [contRemarks, setContRemarks] = useState([])
    

    return(
        <div className="addContactDrawer" >

            {/* HEADING */}
            <div className="addContactHeading" >
                <h1>Add Contact</h1>
                <button onClick={() => {props.setShowAddContactView(false)}} >Return</button>
            </div>

            <hr></hr>

            {/* FORM */}
            <div className="form">

                <div className="question">
                    <h3 className="qustionTitle" >Name</h3>
                    <input type="text" value={contName} onChange={e => {setContName(e.target.value)}} className="answerInput" />
                </div>

                <div className="doubleQuestion">

                    <div className="question">
                        <h3 className="qustionTitle" >Age</h3>
                        <input type="number" value={contAge} onChange={e => {setContAge(e.target.value)}} className="answerInput" />
                    </div>

                    <div className="question">
                        <h3 className="qustionTitle" >Gender</h3>
                        <input type="text" value={contGender} onChange={e => {setContGender(e.target.value)}} className="answerInput" />
                    </div>

                </div>

                <div className="question">
                    <h3 className="qustionTitle" >Address</h3>
                    <input type="text" value={contAddress} onChange={e => {setContAddress(e.target.value)}} className="answerInput" />
                </div>

                <div className="question">
                    <h3 className="qustionTitle" >Location</h3>
                    <div className="addContactMapCon" >
                        {/* Map Snip */}
                        <ContactMap mapLocation={props.mapLocation} ></ContactMap>
                        <button className="editLocBtn" >Edit Location</button>
                    </div>
                    <input type="text" className="answerInput" value={props.mapLocation?.latitude + ", " + props.mapLocation?.longitude} />
                </div>

                <div className="remarks">
                    <h3 className="qustionTitle" >Remarks</h3>
                    
                    <div className="addContRemarksCon">
                        <div className="addContRemarksList"></div>

                        <button className="addRemarksBtn" >Add Remarks</button>
                    </div>
                </div>

                <button className="confirmAddContactBtn" >Confirm and Add Contact</button>

                
            </div>
            
            
        </div>

    )

}

export default AddContact