function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M11.7075 2.76C12.0589 2.4086 12.6285 2.40873 12.9799 2.76L21.2397 11.0198C21.5911 11.3713 21.5911 11.9408 21.2397 12.2922C20.8883 12.6436 20.3187 12.6436 19.9672 12.2922L19.9145 12.2395L15.4594 16.6956C15.474 18.3714 14.8988 20.0091 13.6684 21.2395C13.3169 21.591 12.7474 21.591 12.396 21.2395L8.21138 17.0559L4.90084 20.3469C4.54823 20.6971 3.97866 20.6946 3.62838 20.342C3.27809 19.9894 3.27971 19.4199 3.63228 19.0696L6.93892 15.7825L2.76021 11.6047C2.40876 11.2533 2.40875 10.6828 2.76021 10.3313C3.99062 9.10095 5.6283 8.52573 7.30416 8.54028L11.7592 4.08423L11.7075 4.03247C11.3562 3.68101 11.3562 3.11143 11.7075 2.76Z" fill="currentColor"/>
          </svg>
          Mocha
        </div>
        <div className="nav-search-wrap">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M11.5 3C16.1944 3 20 6.80558 20 11.5C20 13.523 19.2933 15.381 18.1132 16.8404L21.1364 19.8636C21.4879 20.2151 21.4879 20.7849 21.1364 21.1364C20.7849 21.4879 20.2151 21.4879 19.8636 21.1364L16.8404 18.1132C15.381 19.2933 13.523 20 11.5 20C6.80558 20 3 16.1944 3 11.5C3 6.80558 6.80558 3 11.5 3ZM11.5 18.2C15.2003 18.2 18.2 15.2003 18.2 11.5C18.2 7.79969 15.2003 4.8 11.5 4.8C7.79969 4.8 4.8 7.79969 4.8 11.5C4.8 15.2003 7.79969 18.2 11.5 18.2Z" fill="currentColor"/>
          </svg>
          <input type="text" className="nav-search" placeholder="Search warm aesthetics, coffee tones, earth..." />
        </div>
        <div className="nav-links">
          <button className="nav-link active">Home</button>
          <button className="nav-link">Create</button>
          <div className="nav-avatar">A</div>
        </div>
      </nav>
    </>
  )
}
export default Navbar;