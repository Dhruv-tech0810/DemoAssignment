
const Form2 = () =>{
    return(
        <>  
            <center>
                <div className="Formcontainer2">
                    <p className="Form-txt">Contact us</p>
                    <h4 className="Form-txt2">Get In Touch With Us</h4><br />
                    <p className="form-txt3">Get free consultation with a proffesional real <br />estate consultant</p>
                    <div className="Nametxt"><p>Email</p></div>
                    
                    <input type="text" id="Name" className="FormName" placeholder="Enter your Email" /> <br /><br />
                    <div className="Nametxt"><p>PhoneNumber:</p></div>
                    <input type="Number" id="Number" className="FormName" placeholder="Enter your Email" /> <br /><br />
                    
                    <div className="buttonContainer">
                        <button className="button-back">Back</button>
                        <button className="button5">Submit</button>
                    </div>
                    

                </div>
            </center>   
            
        </>
    )
}
export default Form2;