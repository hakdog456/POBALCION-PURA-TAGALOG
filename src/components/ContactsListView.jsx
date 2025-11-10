function ContactsListView(props) {
    
    return(
        <div className="contactsListView" >
            <h1>Contacts</h1>

            <div className="addBtn" onClick={() => {props.setShowAddContactView(true)}} >+</div>

        </div>
    )

}

export default ContactsListView