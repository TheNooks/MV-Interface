import "./Signin.css";

export default function Signin() {
  return <section id="signinview" className="view-section active" aria-label="sign in page">
      <div className="page-wrapper">
        <div className="topbar"></div>
        <div className="center-stage">
          <div className="card-box">
            {/* Icons return and close */}
            <div className="card-nav">
            <button type="button" className="nav-icon-back" aria-label="Go back">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" strokeLinecap="round" stroke-linejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <button type="button" className="nav-icon-close" aria-label="Close sign in">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" Stroke-width="2.3" strokeLinecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            </button>
            </div>

            <div className="badge-icon"></div>
            <h1 className="card-heading" data-1l8n="signinheading">Sign in with email or username</h1>
            <form className="form-stack" id="signinform">

              <div className="input-group">
                <input type="text" id="signinfield" className="signinfield" placeholder="Email or username" required />
              </div>

              <div className="input-group">
                <input type="password" id="signinfield" className="signinfield2" placeholder="Password" required />
              </div>

              <div className="forgotpassword-link">
                <button type="button" className="emerald-link" id="forgotpasswordbtn">Forgot password?</button>
              </div>

              <button type="submit" className="btn-auth-primary" data-il8n="signin">Sign in</button>
              <div className="noaccount-link"></div>
            </form>
            <div className="forgotpassword-link">
              <button type="button" className="emerald-link" id="forgotpasswordbtn">No account? make one here</button>
            </div>



            <p className="divider">Or sign in with</p>
            <div className="buttons-row"></div>
          </div>
        </div>
      </div>
    </section>



    ;

}