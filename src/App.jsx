import { cloneElement, use, useEffect, useState } from "react";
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

import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";

function App() {
  // VARIABLES
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const position = { lat: 15.5339, lng: 120.5999 };

  const contactsCollectionRef = collection(db, "Contacts");

  // console.log(apiKey)

  // HOOKS
  // USE STATE
  const [mapView, setMapView] = useState(false);
  const [fireBaseView, setFireBaseView] = useState(true);

  const [open, setOpen] = useState(false);
  const [contactList, setContactList] = useState([]);

  // HOOKS
  // USE STATE
  // Add Contact States
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [handler, setHandler] = useState("");
  const [number, setNumber] = useState("");

  // Update Contact States
  const [updateName, setUpdateName] = useState("")

  // USE EFFECT
  useEffect(() => {
    getContactList();
  }, []);



  // FUNCTIONS
  async function deleteContact(contactId) {
    const contactDoc = doc(db, "Contacts", contactId)
    await deleteDoc(contactDoc)
    getContactList()
  }

  async function updateNameContact(contactId) {
    const contactDoc = doc(db, "Contacts", contactId)
    await updateDoc(contactDoc, {name: updateName})
    getContactList()
  }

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
        location: new GeoPoint(14.5995, 120.9842),
        name: name,
        number: number,
        remarks: ["hey"],
      });

      getContactList();
    } catch (err) {
      console.error(err);
    }
  }

  const getContactList = async () => {
    // READ THE DATE
    // SET THE CONTACT LIST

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
      {/* MAP VIEW */}
      {mapView && (
        <div className="mapView">
          <APIProvider apiKey={apiKey}>
            <div className="mapCon">
              <Map
                zoom={16}
                center={position}
                mapId={"e15a27a19b0e7de985035363"}
              >
                <AdvancedMarker
                  onClick={() => {
                    setOpen(true);
                  }}
                  position={position}
                >
                  <Pin
                    background={"white"}
                    borderColor={"violet"}
                    glyphColor={"violet"}
                  ></Pin>
                </AdvancedMarker>

                {open && (
                  <InfoWindow
                    position={position}
                    onCloseClick={() => {
                      setOpen(false);
                    }}
                  >
                    <h3>Dustin Gualberto</h3>
                  </InfoWindow>
                )}
              </Map>
            </div>
          </APIProvider>
        </div>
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
              {contactList.map((contact) => (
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
    </>
  );
}

export default App;
