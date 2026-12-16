import "./Signin.css";

export default function Signup() {
  return <section id="signinview" className="view-section active" aria-label="sign in page">
      <div className="page-wrapper">
        <div className="topbar"></div>
        <div className="center-stage">
          <div className="card-box">
            <div className="card-nav"></div>
            <div className="badge-icon"></div>
            <h1 className="card-heading" data-1l8n="signinheading">Sign up with email</h1>
            <form className="form-stack" id="signinform">

              <div className="input-group">
                <input type="text" id="signinfield" className="signinfield" placeholder="Email" required />
              </div>

              <div className="input-group">
                <input type="password" id="signinfield" className="signinfield2" placeholder="Password" required />
              </div>

              <button type="submit" className="btn-auth-primary" data-il8n="signin">Get started</button>
              <div className="noaccount-link"></div>
            </form>
            <div className="forgotpassword-link">
              <button type="button" className="emerald-link" id="forgotpasswordbtn">Already have an account? Sign in here</button>
            </div>



            <p className="divider">Or sign up with</p>
            <div className="buttons-row"></div>
          </div>
        </div>
      </div>
    </section>



    ;

}