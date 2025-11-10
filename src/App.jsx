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

  const [contactList, setContactList] = useState(null);

  // Add Contact States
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
          
          <Maps setMapLocation={setMapLocation} setShowAddContactView={setShowAddContactView} contactList={contactList} ></Maps>
              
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

            setLocation={setLocation}
            setNumber={setNumber}
            setHandler={setHandler}
            setGender={setGender}
            setAge={setAge}
            setAddress={setAddress}
            setName={setName}

          ></AddContact>
        )}

      {/* NAV BAR DIVISION */}
      <div className="navBarDivision">
        
        {/* Maps Icon */}
        <div onClick={() => {selectViewdispatch({view:MainViews.MAPVIEW}); setShowAddContactView(false)}} className={`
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
          <svg className="contactsIcon" width="29" height="27" viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.4008 26L17.4223 25.7939L17.1682 27H18.4008V26ZM18.4021 25.8672L19.3848 25.6822L19.3847 25.6818L18.4021 25.8672ZM16.5101 22.3964L15.9426 23.2198L15.9427 23.2198L16.5101 22.3964ZM8.22296 22.4339L8.801 23.2499L8.80103 23.2499L8.22296 22.4339ZM6.33485 25.9371L7.31742 26.1229L7.31751 26.1225L6.33485 25.9371ZM6.32889 26V27H7.3282L7.32889 26.0007L6.32889 26ZM5.70155 25.8146C5.59915 26.3573 5.9561 26.8803 6.49881 26.9827C7.04152 27.0851 7.56448 26.7281 7.66687 26.1854L6.68421 26L5.70155 25.8146ZM17.07 26.1156C17.1724 26.6583 17.6953 27.0152 18.2381 26.9128C18.7808 26.8104 19.1377 26.2874 19.0353 25.7447L18.0526 25.9301L17.07 26.1156ZM1 3.77778H2C2 2.8174 2.80303 2 3.84211 2V1V0C1.74187 0 0 1.66991 0 3.77778H1ZM3.84211 1V2H20.8947V1V0H3.84211V1ZM20.8947 1V2C21.9338 2 22.7368 2.81739 22.7368 3.77778H23.7368H24.7368C24.7368 1.66992 22.995 0 20.8947 0V1ZM23.7368 3.77778H22.7368V23.2222H23.7368H24.7368V3.77778H23.7368ZM23.7368 23.2222H22.7368C22.7368 24.1826 21.9339 25 20.8947 25V26V27C22.995 27 24.7368 25.3301 24.7368 23.2222H23.7368ZM20.8947 26V25H18.4008V26V27H20.8947V26ZM18.4008 26L19.3793 26.2061C19.4151 26.0364 19.418 25.8585 19.3848 25.6822L18.4021 25.8672L17.4193 26.0523C17.4032 25.9665 17.4044 25.8786 17.4223 25.7939L18.4008 26ZM18.4021 25.8672L19.3847 25.6818C19.0509 23.9131 18.3992 22.4837 17.0775 21.5729L16.5101 22.3964L15.9427 23.2198C16.6479 23.7058 17.1328 24.5339 17.4194 26.0527L18.4021 25.8672ZM16.5101 22.3964L17.0775 21.573C15.8161 20.7037 14.1892 20.4861 12.3684 20.4861V21.4861V22.4861C14.1036 22.4861 15.206 22.7121 15.9426 23.2198L16.5101 22.3964ZM12.3684 21.4861V20.4861C10.5335 20.4861 8.90534 20.7249 7.64488 21.6179L8.22296 22.4339L8.80103 23.2499C9.53792 22.7278 10.6396 22.4861 12.3684 22.4861V21.4861ZM8.22296 22.4339L7.64491 21.6179C6.33435 22.5463 5.68546 23.9851 5.35218 25.7517L6.33485 25.9371L7.31751 26.1225C7.6043 24.6024 8.09051 23.7532 8.801 23.2499L8.22296 22.4339ZM6.33485 25.9371L5.35227 25.7512C5.33671 25.8335 5.32895 25.9166 5.32889 25.9993L6.32889 26L7.32889 26.0007C7.32886 26.042 7.32499 26.0829 7.31742 26.1229L6.33485 25.9371ZM6.32889 26V25H3.84211V26V27H6.32889V26ZM3.84211 26V25C2.80302 25 2 24.1826 2 23.2222H1H0C0 25.3301 1.74188 27 3.84211 27V26ZM1 23.2222H2V3.77778H1H0V23.2222H1ZM7.75 13.5H8.75C8.75 11.5808 10.3483 9.98611 12.3684 9.98611V8.98611V7.98611C9.28715 7.98611 6.75 10.4333 6.75 13.5H7.75ZM12.3684 8.98611V9.98611C14.3885 9.98611 15.9868 11.5808 15.9868 13.5H16.9868H17.9868C17.9868 10.4333 15.4496 7.98611 12.3684 7.98611V8.98611ZM16.9868 13.5H15.9868C15.9868 15.4192 14.3885 17.0139 12.3684 17.0139V18.0139V19.0139C15.4496 19.0139 17.9868 16.5667 17.9868 13.5H16.9868ZM12.3684 18.0139V17.0139C10.3483 17.0139 8.75 15.4192 8.75 13.5H7.75H6.75C6.75 16.5667 9.28715 19.0139 12.3684 19.0139V18.0139ZM20.8947 1V2H25.1579V1V0H20.8947V1ZM25.1579 1V2C26.197 2 27 2.81739 27 3.77778H28H29C29 1.66992 27.2582 0 25.1579 0V1ZM28 3.77778H27V23.2222H28H29V3.77778H28ZM28 23.2222H27C27 24.1826 26.197 25 25.1579 25V26V27C27.2582 27 29 25.3301 29 23.2222H28ZM25.1579 26V25H20.8947V26V27H25.1579V26ZM16.6316 13.5H15.6316C15.6316 15.2275 14.1924 16.6667 12.3684 16.6667V17.6667V18.6667C15.2535 18.6667 17.6316 16.375 17.6316 13.5H16.6316ZM12.3684 17.6667V16.6667C10.5445 16.6667 9.10526 15.2275 9.10526 13.5H8.10526H7.10526C7.10526 16.375 9.48338 18.6667 12.3684 18.6667V17.6667ZM8.10526 13.5H9.10526C9.10526 11.7725 10.5445 10.3333 12.3684 10.3333V9.33333V8.33333C9.48338 8.33333 7.10526 10.625 7.10526 13.5H8.10526ZM12.3684 9.33333V10.3333C14.1924 10.3333 15.6316 11.7725 15.6316 13.5H16.6316H17.6316C17.6316 10.625 15.2535 8.33333 12.3684 8.33333V9.33333ZM6.68421 26L7.66687 26.1854C7.94587 24.7067 8.40442 23.9597 9.00954 23.531C9.65265 23.0754 10.6592 22.8333 12.3684 22.8333V21.8333V20.8333C10.5534 20.8333 9.02017 21.0724 7.85338 21.899C6.64859 22.7525 6.02715 24.0889 5.70155 25.8146L6.68421 26ZM12.3684 21.8333V22.8333C14.0879 22.8333 15.0954 23.0607 15.7379 23.5035C16.3348 23.9148 16.7913 24.6387 17.07 26.1156L18.0526 25.9301L19.0353 25.7447C18.7093 24.0171 18.0858 22.6926 16.8728 21.8567C15.7054 21.0521 14.1731 20.8333 12.3684 20.8333V21.8333ZM20.8947 26V25H3.84211V26V27H20.8947V26Z" fill="#5FE9BE"/>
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
