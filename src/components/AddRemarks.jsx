import { useState } from "react"


// Remark Component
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
function AddRemarks(props){

    // VARIABLES

    // STATES
    const [deacRemarkBtn, setDeacRemarkBtn] = useState(false)
    const [actRemarkControls, setactRemarkControls] = useState(false)

        // New Remark States
        const [remarkContent, setRemarkContent] = useState("")
    
    // FUNCTIONS
        // Adding remark to a NEW CONTACT
        function remarkNewContact(){
            props.setRemarksList([{
                remarkSenderName: "Dustin Gualbeto", // temporary account name
                remarkDate: new Date(),
                remarkContent: remarkContent
            }, ...props.remarksList])
            setRemarkContent("")
        }
    


    // Main Return
    return (
        <div className="addRemarksDrawer">

            {/* HEADING */}
            <div className="addRemarksHeadingCon">
                <p className="addRemarksHeading" >{props?.remarkDisplayName}'s Remarks</p>

                <img onClick={() => props.setShowAddRemarkView(false)} className="remarksBackBtn" src="src\assets\backBTn.svg" alt="" />
            </div>

            <div className="remarksList">

                {/* REMARK LIST */}
                {/* If mode is "Add new Contact" */}
                {props.remarksList.map((remark) => {
                    return (
                        <Remark
                            remarkSenderName={remark.remarkSenderName}
                            remarkDate={remark.remarkDate}
                            remarkContent={remark.remarkContent}
                        ></Remark>
                    )
                })}

                {/* If mode is "Add Remark to Existing Contact" */}


                
                {/* REMARKS LIST CONTROLS AND BUTTONS */}
                {/* "Add a remark" Button */}
                <div className={`add_a_remark_btn 
                    ${deacRemarkBtn ? "deacRemarkBtn" : ""}`}
                    onClick={() => {setDeacRemarkBtn(true); setactRemarkControls(true)}}
                >
                    Add A Remark
                </div>

                {/* Adding remark Button controls */}

                <div onClick={() => {setDeacRemarkBtn(false); setactRemarkControls(false)}} className={`deacRemarkControlsBtn
                    ${!actRemarkControls ? "deacDeacRemarkCcontrolsBtn" : ""}`} >
                    <img height={11} src="src\assets\deacRemarkControlsIcon.svg" alt="" />
                </div>
                
                <div className={`add_a_remark_controls
                    ${actRemarkControls ? "actRemarkControls" : ""}`}

                >
                    <textarea value={remarkContent} onChange={e => setRemarkContent(e.target.value)} className="addRemarkTxtArea" placeholder="Type your remarks here" name="" id=""></textarea>    
                    <div onClick={() => remarkNewContact()} className="confirmAddRemarkBtn" >Add Remark</div>
                </div>
            </div>

            
        </div>
    )

}

export default AddRemarks