import { cloneElement, use, useEffect, useState, useReducer, useMemo, Suspense } from "react";
import React from 'react';
import { Route, Routes, useSearchParams } from 'react-router-dom';


import "./App.css";
import Auth from "./components/Auth";
import { db, auth } from "./config/firebase";
import {
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  collection,
  GeoPoint,
  doc
} from "firebase/firestore";


// import Maps from "./components/Maps";
const Maps = React.lazy(() => import('./components/Maps'));

import { renderToString } from "react-dom/server";
import AddContact from "./components/AddContact";
import ContactsListView from "./components/ContactsListView";
import AddRemarks from "./components/AddRemarks";

// LIBRARY COLLECTIONS
let MainViews = {
  HOMEVIEW : "HOMEVIEW",
  MAPVIEW : "MAPVIEW",
  CONTACTSVIEW : "CONTACTSVIEW"
} 


function App() {
  // VARIABLES
  const contactsCollectionRef = collection(db, "Contacts");

  // console.log(apiKey)

  // HOOKS
  // USE REDUCER
  const [selectedView, selectViewdispatch] = useReducer(changeView, MainViews.HOMEVIEW)

  // USE STATE
  const [fireBaseView, setFireBaseView] = useState(false);

    // Add Contact View
    const [showAddContactView ,setShowAddContactView] = useState(true)
    const [mapLocation, setMapLocation] = useState()

    // Add Remarks View 
    const [remarkDisplayName, setRemarkDisplayName] = useState("")
    const [showAddRemarkView, setShowAddRemarkView] = useState(false)
    const [remarksList, setRemarksList] = useState([])

    // Maps View 
    const [captureLocationMode, setCaptureLocationMode] = useState(false)


  const [contactList, setContactList] = useState(null);

  // Adding new Contact States
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [handler, setHandler] = useState("");
  const [number, setNumber] = useState("");
  const [location, setLocation] = useState()
  const [remarks, setRemarks] = useState()

  // Update Contact States
  const [updateName, setUpdateName] = useState("")

  // USE EFFECT
  useEffect(() => {
    getContactList();    
  }, []);


  // FUNCTIONS
  // Change View Function
  function changeView(state, action){

    switch (action.view) {
      case MainViews.HOMEVIEW:
        return MainViews.HOMEVIEW
        
      case MainViews.MAPVIEW:
        return MainViews.MAPVIEW

      case MainViews.CONTACTSVIEW:
        return MainViews.CONTACTSVIEW

    }
  }

  // Delete Contact Function
  async function deleteContact(contactId) {
    const contactDoc = doc(db, "Contacts", contactId)
    await deleteDoc(contactDoc)
    getContactList()
  }

  // Update name function
  async function updateNameContact(contactId) {
    const contactDoc = doc(db, "Contacts", contactId)
    await updateDoc(contactDoc, {name: updateName})
    getContactList()
  }

  // Add Contact Function
  async function addContact() {
    try {
      await addDoc(contactsCollectionRef, {
        address: address,
        age: age,
        dateFound: Date.now(),
        gender: gender,
        handler: handler,
        handlerId: auth?.currentUser?.uid,
        housePicture: "",
        location: new GeoPoint(location.latitude, location.longitude),
        name: name,
        number: number,
        remarks: remarks,
      });

      getContactList();
    } catch (err) {
      console.error(err);
    }
  }

  // Function to get data from DataBase (FireStore)
  const getContactList = async () => {
    try {
      const data = await getDocs(contactsCollectionRef);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      console.log(filteredData);
      setContactList(filteredData);
    } catch (err) {
      console.error(err);
    }
  };

  // RENDERING
  return (
    <>
      
      {/* MAIN CONTENT DIVISION */}
      <div className="mainContent">
        {/* HOME VIEW */}
        {selectedView == MainViews.HOMEVIEW && (
          <>
            <div className="homeView" >

            </div>
          </>
        )}

        {/* MAP VIEW */}
        <div style={{display: selectedView == MainViews.MAPVIEW ? "flex":"none"}} className="mapView">
          
          <Maps 
            setMapLocation={setMapLocation} 
            setShowAddContactView={setShowAddContactView} 
            contactList={contactList}
            captureLocationMode={captureLocationMode}
            setCaptureLocationMode={setCaptureLocationMode}
          ></Maps>
              
        </div>
        

        {/* CONTACT LIST VIEW */}
        {selectedView == MainViews.CONTACTSVIEW && (
          <>
            <ContactsListView setShowAddContactView={setShowAddContactView} ></ContactsListView>
          </>
        )}

        {/* FIREBASE TESTING VIEW */}
        {fireBaseView && (
          <div className="fireBaseTesting">
            {/* Title */}
            <h1>FIREBASE</h1>

            {/* App */}
            <div className="App">
              {/* Auth */}
              <Auth></Auth>

              <hr />
              {/* Add Ccontact */}
              <h1>Add Contact</h1>
              <div className="addContact">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                  placeholder="Name"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                  }}
                  placeholder="Address"
                />
                <input
                  type="text"
                  placeholder="Age"
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                  }}
                />
                <input
                  type="text"
                  placeholder="Gender"
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value);
                  }}
                />
                <input
                  type="text"
                  placeholder="Handler"
                  value={handler}
                  onChange={(e) => {
                    setHandler(e.target.value);
                  }}
                />
                <input
                  type="text"
                  placeholder="Number"
                  value={number}
                  onChange={(e) => {
                    setNumber(e.target.value);
                  }}
                />

                <button onClick={addContact}>Add Contact</button>
              </div>

              {/* Contact List */}
              <h1>Contact List</h1>
              <hr />
              <div>
                {contactList?.map((contact) => (
                  <div>
                    <h2>{contact.name}</h2>
                    <h3>Age: {contact.age}</h3>
                    {contact.remarks.map((remark) => (
                      <p>"{remark}"</p>
                    ))}
                    <input onChange={(e) => {setUpdateName(e.target.value)}} placeholder="New Name" type="text" />
                    <button onClick={() => {updateNameContact(contact.id)}} >Update Name</button>
                    <button onClick={() => {deleteContact(contact.id)}} >Delete Contact</button>
                    <hr />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ADD CONTACT VIEW - DRAWER RIGHT */}
        {showAddContactView && (
          <AddContact 
            mapLocation={mapLocation} 
            setShowAddContactView={setShowAddContactView} 
            setShowAddRemarkView={setShowAddRemarkView}
            setRemarkDisplayName={setRemarkDisplayName}
            remarksList={remarksList}
            goToMapView={() => {
              selectViewdispatch({view:MainViews.MAPVIEW})
              setShowAddContactView(false)
              selectViewdispatch({view: MainViews.MAPVIEW})
              setCaptureLocationMode(true)
            }}
            setCaptureLocationMode={setCaptureLocationMode}

            setLocation={setLocation}
            setNumber={setNumber}
            setHandler={setHandler}
            setGender={setGender}
            setAge={setAge}
            setAddress={setAddress}
            setName={setName}

          ></AddContact>
        )}

      {/* ADD REMARK VIEW - DRAWER RIGHT */}
       {showAddRemarkView && (
        <AddRemarks
          setShowAddRemarkView={setShowAddRemarkView}
          remarkDisplayName={remarkDisplayName}
          remarksList={remarksList}
          setRemarksList={setRemarksList}
        ></AddRemarks>
       )}

      {/* NAV BAR DIVISION */}
      <div className="navBarDivision">
        
        {/* Maps Icon */}
        <div onClick={() => {
          selectViewdispatch({view: MainViews.MAPVIEW})
          setShowAddContactView(false)
          setCaptureLocationMode(false)
        }} className={`
          mapsIconCon
          ${selectedView == MainViews.MAPVIEW ? "activeIcon2" : ""}`}>
          <svg className="mapsIcon" width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.05 19C2.55065 19.953 1 21.2808 1 22.7496C1 25.6494 7.04416 28 14.5 28C21.9559 28 28 25.6494 28 22.7496C28 21.2808 26.4493 19.953 23.95 19M14.5 10H14.515M23.5 10C23.5 16.0956 16.75 19 14.5 23.5C12.25 19 5.5 16.0956 5.5 10C5.5 5.02944 9.52944 1 14.5 1C19.4706 1 23.5 5.02944 23.5 10ZM16 10C16 10.8284 15.3285 11.5 14.5 11.5C13.6716 11.5 13 10.8284 13 10C13 9.17158 13.6716 8.5 14.5 8.5C15.3285 8.5 16 9.17158 16 10Z" stroke="#5FE9BE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>

          {selectedView == MainViews.MAPVIEW && (
            <div className="circleBg"></div>
          )}

        </div>

        {/* Home Icon */}

        <div onClick={() => {selectViewdispatch({view: MainViews.HOMEVIEW});setShowAddContactView(false)}} className={`
          homeIconCon
          ${selectedView == MainViews.HOMEVIEW ? "activeIcon2" : ""}
          `} >
          <svg className="homeIcon" width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.0026 28V23.4987C10.0026 21.0127 12.0179 18.9974 14.5039 18.9974C16.99 18.9974 19.0051 21.0127 19.0051 23.4987V28M3.20436 6.28809L12.7219 1.42998C13.8387 0.856672 15.1632 0.856672 16.2801 1.42998L25.7976 6.28809C27.298 7.19398 28.135 8.88927 27.9421 10.6313L28 20.2857C28 24.5463 24.5461 28 20.2857 28H8.71429C4.4538 28 1 24.5463 1 20.2857L1.05979 10.6428C0.862185 8.89687 1.6999 7.19581 3.20436 6.28809Z" stroke="#5FE9BE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>

        
          {selectedView == MainViews.HOMEVIEW && (
            <div className="circleBg"></div>
          )}
          

        </div>


        {/* Contacts Icon */}

        <div onClick={() => {selectViewdispatch({view: MainViews.CONTACTSVIEW});setShowAddContactView(false)}} className={`
          contactsIconCon
          ${selectedView == MainViews.CONTACTSVIEW ? "activeIcon" : ""}
          `}>
          <svg className="contactsIcon" width="30" height="28" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.9008 26.5L17.433 26.1908L17.0519 28H18.9008V26.5ZM18.9021 26.3672L20.3762 26.0896L20.376 26.089L18.9021 26.3672ZM17.0101 22.8964L16.1589 24.1315L16.159 24.1316L17.0101 22.8964ZM8.72296 22.9339L9.59002 24.1579L9.59007 24.1579L8.72296 22.9339ZM6.83485 26.4371L8.30871 26.7159L8.30884 26.7152L6.83485 26.4371ZM6.82889 26.5V28H8.32786L8.32889 26.501L6.82889 26.5ZM5.71022 26.2219C5.55662 27.036 6.09204 27.8204 6.9061 27.974C7.72017 28.1276 8.50461 27.5922 8.6582 26.7781L7.18421 26.5L5.71022 26.2219ZM17.0786 26.7083C17.2323 27.5223 18.0167 28.0577 18.8308 27.9041C19.6448 27.7505 20.1802 26.9661 20.0266 26.152L18.5526 26.4301L17.0786 26.7083ZM1.5 4.27778H3C3 3.60427 3.56832 3 4.34211 3V1.5V0C1.97658 0 0 1.88304 0 4.27778H1.5ZM4.34211 1.5V3H21.3947V1.5V0H4.34211V1.5ZM21.3947 1.5V3C22.1685 3 22.7368 3.60425 22.7368 4.27778H24.2368H25.7368C25.7368 1.88305 23.7603 0 21.3947 0V1.5ZM24.2368 4.27778H22.7368V23.7222H24.2368H25.7368V4.27778H24.2368ZM24.2368 23.7222H22.7368C22.7368 24.3958 22.1686 25 21.3947 25V26.5V28C23.7603 28 25.7368 26.117 25.7368 23.7222H24.2368ZM21.3947 26.5V25H18.9008V26.5V28H21.3947V26.5ZM18.9008 26.5L20.3686 26.8092C20.4177 26.5759 20.4217 26.3315 20.3762 26.0896L18.9021 26.3672L17.428 26.6448C17.3995 26.4935 17.4018 26.3391 17.433 26.1908L18.9008 26.5ZM18.9021 26.3672L20.376 26.089C20.0305 24.2578 19.3371 22.6782 17.8612 21.6612L17.0101 22.8964L16.159 24.1316C16.7101 24.5113 17.1532 25.1891 17.4281 26.6454L18.9021 26.3672ZM17.0101 22.8964L17.8613 21.6613C16.4687 20.7016 14.7107 20.4861 12.8684 20.4861V21.9861V23.4861C14.5822 23.4861 15.5535 23.7143 16.1589 24.1315L17.0101 22.8964ZM12.8684 21.9861V20.4861C11.007 20.4861 9.24719 20.7242 7.85584 21.7099L8.72296 22.9339L9.59007 24.1579C10.1961 23.7285 11.1661 23.4861 12.8684 23.4861V21.9861ZM8.72296 22.9339L7.85589 21.7099C6.39531 22.7445 5.70575 24.3308 5.36085 26.159L6.83485 26.4371L8.30884 26.7152C8.58401 25.2567 9.02955 24.5549 9.59002 24.1579L8.72296 22.9339ZM6.83485 26.4371L5.36098 26.1583C5.33964 26.2711 5.32897 26.3852 5.32889 26.499L6.82889 26.5L8.32889 26.501C8.32884 26.5734 8.32206 26.6453 8.30871 26.7159L6.83485 26.4371ZM6.82889 26.5V25H4.34211V26.5V28H6.82889V26.5ZM4.34211 26.5V25C3.56831 25 3 24.3958 3 23.7222H1.5H0C0 26.117 1.9766 28 4.34211 28V26.5ZM1.5 23.7222H3V4.27778H1.5H0V23.7222H1.5ZM8.25 14H9.75C9.75 12.3677 11.1136 10.9861 12.8684 10.9861V9.48611V7.98611C9.52185 7.98611 6.75 10.6465 6.75 14H8.25ZM12.8684 9.48611V10.9861C14.6232 10.9861 15.9868 12.3677 15.9868 14H17.4868H18.9868C18.9868 10.6465 16.2149 7.98611 12.8684 7.98611V9.48611ZM17.4868 14H15.9868C15.9868 15.6323 14.6232 17.0139 12.8684 17.0139V18.5139V20.0139C16.2149 20.0139 18.9868 17.3535 18.9868 14H17.4868ZM12.8684 18.5139V17.0139C11.1136 17.0139 9.75 15.6323 9.75 14H8.25H6.75C6.75 17.3535 9.52185 20.0139 12.8684 20.0139V18.5139ZM21.3947 1.5V3H25.6579V1.5V0H21.3947V1.5ZM25.6579 1.5V3C26.4317 3 27 3.60425 27 4.27778H28.5H30C30 1.88305 28.0235 0 25.6579 0V1.5ZM28.5 4.27778H27V23.7222H28.5H30V4.27778H28.5ZM28.5 23.7222H27C27 24.3958 26.4317 25 25.6579 25V26.5V28C28.0235 28 30 26.117 30 23.7222H28.5ZM25.6579 26.5V25H21.3947V26.5V28H25.6579V26.5ZM17.1316 14H15.6316C15.6316 15.4406 14.4271 16.6667 12.8684 16.6667V18.1667V19.6667C16.0188 19.6667 18.6316 17.1619 18.6316 14H17.1316ZM12.8684 18.1667V16.6667C11.3098 16.6667 10.1053 15.4406 10.1053 14H8.60526H7.10526C7.10526 17.1619 9.7181 19.6667 12.8684 19.6667V18.1667ZM8.60526 14H10.1053C10.1053 12.5594 11.3098 11.3333 12.8684 11.3333V9.83333V8.33333C9.7181 8.33333 7.10526 10.8381 7.10526 14H8.60526ZM12.8684 9.83333V11.3333C14.4271 11.3333 15.6316 12.5594 15.6316 14H17.1316H18.6316C18.6316 10.8381 16.0188 8.33333 12.8684 8.33333V9.83333ZM7.18421 26.5L8.6582 26.7781C8.92555 25.3612 9.34338 24.7615 9.79858 24.439C10.3108 24.0761 11.1857 23.8333 12.8684 23.8333V22.3333V20.8333C11.0269 20.8333 9.36205 21.0717 8.06434 21.991C6.70963 22.9508 6.04747 24.4344 5.71022 26.2219L7.18421 26.5ZM12.8684 22.3333V23.8333C14.5667 23.8333 15.443 24.0629 15.9542 24.4152C16.3971 24.7204 16.8118 25.2941 17.0786 26.7083L18.5526 26.4301L20.0266 26.152C19.6888 24.3617 19.0235 22.887 17.6565 21.945C16.3579 21.05 14.6944 20.8333 12.8684 20.8333V22.3333ZM21.3947 26.5V25H4.34211V26.5V28H21.3947V26.5Z" fill="#5FE9BE"/>
          </svg>


        
          {selectedView == MainViews.CONTACTSVIEW && (
            <div className="circleBg"></div>
          )}

        </div>

        
      </div>
      

    </>
  );
}

export default App;
