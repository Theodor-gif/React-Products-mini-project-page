import Style from './Contact.module.css'

function Contact(){
    return(
        <div>
            <div className={Style.titleContainer}>
                <h2>Contact</h2>
            </div>
            <div className={Style.mainContainer}>
                <form action='' method='post'>
                    <label htmlFor='firstName'></label>
                    <input id='firstName' type='text' name='firstName' required placeholder='First Name' autoComplete='on'/>
                    <br/>
                    <label htmlFor='lastName'></label>
                    <input id='lastName' type='text' name='lastName' required placeholder='Last Name' autoComplete='on'/>
                    <br/>
                    <label htmlFor='email'></label>
                    <input id='email' type='email' name='email' required placeholder='Email' autoComplete='on'/>
                    <br/>
                    <label htmlFor='message'>Description</label>
                    <br/>
                    <textarea
                        name="message"
                        id="message"
                        placeholder="Type here..."
                        rows={5}
                        cols={40}
                        maxLength={500}
                        required
                    />
                    <br/>
                    <div className={Style.btnContainer}>
                        <button type='button' value='Send'>Send</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Contact