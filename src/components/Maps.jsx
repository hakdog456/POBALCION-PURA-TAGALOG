/* global google */

import { useState } from "react";
import { useEffect } from "react";
import { useRef, forwardRef, useImperativeHandle } from "react";
import { createPortal } from 'react-dom';
import React from "react"
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
  Marker,
  useMap,
  useMapsLibrary,
  GoogleMapsContext
} from "@vis.gl/react-google-maps";
import { MarkerClusterer } from "@googlemaps/markerclusterer";



import { confirmPasswordReset } from "firebase/auth";

// import { contactList } from "../assets/contactList.js";
import { UNSAFE_LocationContext } from "react-router-dom";


// DIRECTIONS COMPONENT
function Directions(props){

  //SAFETY
  if (!props.contactDirection){
    console.log("contact lists is null")
    return null
  }
  console.log("FOUND CONTACT LISTS")

  // VARIABLES
  const map = useMap()
  const routesLibrary = useMapsLibrary("routes")

  // HOOKS
  const [directionsService, setDirectionsService] = useState()
  const [directionsRenderer, setDirectionsRenderer] = useState()
  const [routes, setRoutes] = useState([])
  const [routeIndex, setRouteIndex] = useState(0)

  // VARIABLES AFTER HOOKS
  const selectedRoute = routes[routeIndex]
  const leg = selectedRoute?.legs[0]


  // Storing the Directions Service and DIrections Renderer to the states
  useEffect(() => {
    if (!routesLibrary || !map ){
      return
    }

    setDirectionsService(new routesLibrary.DirectionsService())
    setDirectionsRenderer(new routesLibrary.DirectionsRenderer({map}))
  }, [routesLibrary, map])

  // Using the Directions Service and Renderer
  useEffect(() => {
    if (!directionsService || !directionsRenderer) {
      return
    }

    directionsService.route({
      origin: "Barangay Aguso, Tarlac City, Tarlac, Philippines",
      destination: {lat: props.contactDirection.location._lat, lng: props.contactDirection.location._long},
      travelMode: google.maps.TravelMode.DRIVING,
      provideRouteAlternatives: true,
    }).then(response => {
      directionsRenderer.setDirections(response)
      setRoutes(response.routes)
    })
  }, [directionsService, directionsRenderer, props])

  useEffect(() => {
    if (!directionsRenderer) return

    directionsRenderer.setRouteIndex(routeIndex)

  }, [routeIndex, directionsRenderer, props])

  if (!leg) return null

  // FUNCTIONS
  function exitDirectionsMode(){
    directionsRenderer.setMap(null)
    props.setContactDirection(null)
    directionsRenderer.setDirections({ routes: [] })
  }
  
  

  // RENDER
  return(
    <div className="directions">
      <h2>{selectedRoute.summary}</h2>
      <p>{leg.start_address.split(",")[0]} to {leg.end_address.split(",")[0]}</p>
      <p>Distance: {leg.distance?.text}</p>
      <p>Duration: {leg.duration?.text}</p>

      <h2>Other Routes Available</h2>
      <ul>
        {routes.map((route, index) => (
          <li onClick={() => {setRouteIndex(index)}} key={route.summary} >
              {route.summary}
          </li>
          ))}
      </ul>

      <button onClick={() => {exitDirectionsMode()}} >Remove Directions</button>
    </div>
  )
}


// MARKERS COMPONENT
function Markers(props){
  
  // VARIABLES
  const map = useMap()

  // HOOKS
  // USE STATE
  const [locations, setLocations] = useState(null)

  // USE EFFECT
  // Setting up markers
  useEffect(() => {
    if (!map || !props.contactList){
      return
    }
    
    // const contactList = props.contactList
  //   const contactList = [
  // {
  //   id: 1,
  //   name: "BLDJ Wellness HQ",
  //   location: { _lat: 15.5341, _long: 120.6000 }
  // },
  // {
  //   id: 2,
  //   name: "San Roque Market",
  //   location: { _lat: 15.5332, _long: 120.5994 }
  // },
  // {
  //   id: 3,
  //   name: "Aguso Barangay Hall",
  //   location: { _lat: 15.5328, _long: 120.5985 }
  // },
  // {
  //   id: 4,
  //   name: "Aguso Elementary School",
  //   location: { _lat: 15.5347, _long: 120.6009 }
  // },
  // {
  //   id: 5,
  //   name: "Tarlac Capitol",
  //   location: { _lat: 15.5355, _long: 120.6012 }
  // },
  // {
  //   id: 6,
  //   name: "McArthur Highway Spot",
  //   location: { _lat: 15.5330, _long: 120.6022 }
  // },
  // {
  //   id: 8,
  //   name: "NEPO Mart Tarlac",
  //   location: { _lat: 15.5325, _long: 120.6040 }
  // },
  // {
  //   id: 1,
  //   name: "San Manuel Barangay Hall",
  //   location: { _lat: 15.5315, _long: 120.6042 }
  // },
  // {
  //   id: 2,
  //   name: "Tarlac State University Main Campus",
  //   location: { _lat: 15.4869, _long: 120.5897 }
  // },
  // {
  //   id: 3,
  //   name: "SM City Tarlac",
  //   location: { _lat: 15.5349, _long: 120.6033 }
  // },
  // {
  //   id: 4,
  //   name: "Caturay, Gerona",
  //   location: { _lat: 15.6080, _long: 120.5970 }
  // },
  // {
  //   id: 5,
  //   name: "Poblacion, Capas",
  //   location: { _lat: 15.3315, _long: 120.5904 }
  // },
  // {
  //   id: 6,
  //   name: "Moncada Public Market",
  //   location: { _lat: 15.7342, _long: 120.5748 }
  // },
  // {
  //   id: 7,
  //   name: "Concepcion Plaza",
  //   location: { _lat: 15.3245, _long: 120.6512 }
  // },
  // {
  //   id: 8,
  //   name: "Victoria Tarlac Town Hall",
  //   location: { _lat: 15.5776, _long: 120.6893 }
  // }
  //   ];
    // const contactList = contactList  

    const infoWindow = new google.maps.InfoWindow

    const markers = props.contactList.map((contact) => {
      const marker = new google.maps.Marker({
        position: {lat: contact.location._lat, lng: contact.location._long},
        title: contact.name
      })

      
      marker.addListener("click", () => {
        infoWindow.setContent(`<h2>${contact.name}</h2>`)
        infoWindow.open(map, marker)
        
        props.trigger(contact)
        
      })

      map.addListener("dragstart", () => {
        infoWindow.close()
      })
      map.addListener("click", () => {
        infoWindow.close()
      })
      map.addListener("zoom_changed", () => {
        infoWindow.close()
      })

      return marker
    })
 
    console.log(markers)

    const clusterer = new MarkerClusterer({markers, map})

    return () => {
      markers.forEach(marker => marker.setMap(null));
      clusterer.clearMarkers();
    };


  }, [map, props])

  // FUNCTIONS

  return null
}

// Center Listener
function CenterListener(props){

  // VARIABLES
  const map = useMap()

  // HOOKS
  useEffect(() => {
     if (!map) return

      const listener = map.addListener("idle", () => {
        const center = map.getCenter()
      
        props.setViewState({latitude: center.lat(), longitude: center.lng()})
      
      })

      return () => listener.remove

  }, [map])

  return null

}

// MAP CHILD COMPONENT
function MapChild(props){

  // VARIABLES
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const position = { lat: 15.5339, lng: 120.5999 };

  // HOOKS
  const [contactDirection, setContactDirection] = useState(props.contactDirection)
  // const [captureLocationMode, setCaptureLocationMode] = useState(false)
  

  useEffect(() => {
    setContactDirection(props.contactDirection)
    }, [props.contactDirection]
  )
  const [viewState, setViewState] = useState({
    latitude: 15.5339,   // Manila
    longitude: 120.5999,
  })

  // FUNCTIONS
 
  
  // RENDER
  return (
    <>
      <APIProvider apiKey={apiKey}>
          <Map 
          {...viewState}
          gestureHandling={"greedy"}
          defaultCenter={position}
          defaultZoom={15} 
          mapId={"e15a27a19b0e7de9481eb74b"}
          fullscreenControl={false}
          streetViewControl={false}
          mapTypeControl={false}
          >

            {/* If Capture Location mode is off */}
            {!props.captureLocationMode && (
              <>
                <Markers trigger={props.trigger} contactList={props.contactList} ></Markers>
                <Directions setContactDirection={props.setContactDirection} contactDirection={contactDirection} ></Directions>
              </>
            )}

            {/* If Capture Location mode is on */}
            {props.captureLocationMode && (
              <>
                <CenterListener setViewState={setViewState} ></CenterListener>
                <div className="centerDot" ></div>
                <div className="confirmLocationBtn" onClick={() => {
                    console.log(viewState.latitude, viewState.longitude)
                    props.setMapLocation({latitude:viewState.latitude, longitude: viewState.longitude})
                    props.setShowAddContactView(true)
                  }} >Confirm Location</div>
              </>
            )}

          </Map>
      </APIProvider>

    </>
  );

}

// BOTTOM DRAWER COMPONENT
const BottomDrawer = forwardRef((props, ref) =>{

  // VARIABLES

  // HOOKS
  const [show, setShow] = useState(false)
  const [contact, setContact] = useState(null)
  
  // FUNCTIONS
  
  // Handle setShow from another child component
    useImperativeHandle(ref,
      () => ({
        showDrawer: (contact) => {
          setShow(true)
          setContact(contact)
        }
      })
    )


  // RENDER
  return(
    (show && (
      <div className="bottomDrawer" >

        <button onClick={() => {setShow(false)}} >Close</button>

        <h2>{contact.name}</h2>

        <button onClick={() => {props.setContactDirection(contact); console.log("directions pressed"); console.log(contact)}} >Show Directions</button>

        <button>Clear Directions</button>
        
      </div>
    ))
  )
})

// MAIN
function Maps(props) {

  // VARIABLES
  const contactList = props.contactList
  
  // HOOKS
  const bottomDrawerRef = useRef()
  const handleTrigger = (contact) => {
    bottomDrawerRef.current?.showDrawer(contact)
  }
  const [contactDirection, setContactDirection] = useState()
  console.log("rawrr")
  // FUNCTIONS

  
  // RENDER
  return (
    <>
      <div className="mapView">
        
        <MapChild 
        // contactList={contactList} 
          setContactDirection={setContactDirection} 
          contactDirection={contactDirection} 
          trigger={handleTrigger} 
          contactList={props.contactList} 
          setShowAddContactView={props.setShowAddContactView}
          setMapLocation={props.setMapLocation}
          captureLocationMode={props.captureLocationMode}
          setCaptureLocationMode={props.setCaptureLocationMode}
        ></MapChild>
        
        {/* Bottom Drawer */}
        <BottomDrawer setContactDirection={setContactDirection} ref={bottomDrawerRef} ></BottomDrawer>

      </div>
    </>
  );
}

export default Maps;

