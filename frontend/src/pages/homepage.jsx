import {useref,usestate,useEffect} from 'react'
import "./Homepage.css";


const Homepage = ()=>{
    

  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">V</div>
          <h2>Ventixe</h2>
        </div>

        <nav className="menu">
          <a className="menu-item active">▦ Dashboard</a>
          <a className="menu-item">☑ Bookings</a>
          <a className="menu-item">▤ Invoices</a>
          <a className="menu-item">✉ Inbox</a>
          <a className="menu-item">▣ Calendar</a>
          <a className="menu-item">🎟 Events</a>
          <a className="menu-item">ⓢ Financials</a>
          <a className="menu-item">▭ Gallery</a>
          <a className="menu-item">☆ Feedback</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Hello Orlando, welcome back!</p>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <input type="text" placeholder="Search anything" />
              <span>⌕</span>
            </div>

            <button className="icon-btn">🔔</button>
            <button className="icon-btn">⚙</button>

            <div className="profile">
              <img
                src="https://i.pravatar.cc/80?img=12"
                alt="profile"
              />
              <div>
                <h4>Orlando Laurentius</h4>
                <p>Admin</p>
              </div>
            </div>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-icon">▣</div>
              <div>
                <p>Upcoming Events</p>
                <h2>345</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">☑</div>
              <div>
                <p>Total Bookings</p>
                <h2>1798</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🎟</div>
              <div>
                <p>Tickets Sold</p>
                <h2>1250</h2>
              </div>
            </div>
          </div>

          <div className="content-layout">
            <div className="left-section">
              <div className="cards-row">
                <div className="card ticket-card">
                  <div className="card-header">
                    <h3>Ticket Sales</h3>
                    <button>This Week⌄</button>
                  </div>

                  <div className="donut">
                    <div className="donut-inner">
                      <p>Total Ticket</p>
                      <h2>2,780</h2>
                    </div>
                  </div>

                  <div className="ticket-list">
                    <div className="ticket-item">
                      <span className="bar pink"></span>
                      <div>
                        <p>Sold Out</p>
                        <h3>1,251</h3>
                      </div>
                      <strong>45%</strong>
                    </div>

                    <div className="ticket-item">
                      <span className="bar blue"></span>
                      <div>
                        <p>Fully Booked</p>
                        <h3>834</h3>
                      </div>
                      <strong>30%</strong>
                    </div>

                    <div className="ticket-item">
                      <span className="bar light"></span>
                      <div>
                        <p>Available</p>
                        <h3>695</h3>
                      </div>
                      <strong>25%</strong>
                    </div>
                  </div>
                </div>

                <div className="card revenue-card">
                  <div className="card-header">
                    <h3>Sales Revenue</h3>
                    <button>Last 8 Months⌄</button>
                  </div>

                  <p>Total Revenue</p>
                  <h2>$348,805</h2>

                  <div className="chart">
                    <div className="month">
                      <span className="revenue h1"></span>
                      <span className="profit p1"></span>
                      <p>Jan</p>
                    </div>
                    <div className="month">
                      <span className="revenue h2"></span>
                      <span className="profit p2"></span>
                      <p>Feb</p>
                    </div>
                    <div className="month">
                      <span className="revenue h3"></span>
                      <span className="profit p3"></span>
                      <p>Mar</p>
                    </div>
                    <div className="month active-month">
                      <span className="revenue h4"></span>
                      <span className="profit p4"></span>
                      <p>Apr</p>
                    </div>
                    <div className="month">
                      <span className="revenue h5"></span>
                      <span className="profit p5"></span>
                      <p>May</p>
                    </div>
                    <div className="month">
                      <span className="revenue h6"></span>
                      <span className="profit p6"></span>
                      <p>Jun</p>
                    </div>
                    <div className="month">
                      <span className="revenue h7"></span>
                      <span className="profit p7"></span>
                      <p>Jul</p>
                    </div>
                    <div className="month">
                      <span className="revenue h8"></span>
                      <span className="profit p8"></span>
                      <p>Aug</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card popular-card">
                <div className="card-header">
                  <h3>Popular Events</h3>
                  <button>Popular⌄</button>
                </div>

                <div className="progress-row">
                  <p>Music</p>
                  <div className="progress-bg">
                    <div className="progress-fill music">40%</div>
                    <span>20,000 Events</span>
                  </div>
                </div>

                <div className="progress-row">
                  <p>Sports</p>
                  <div className="progress-bg">
                    <div className="progress-fill sports">35%</div>
                    <span>17,500 Events</span>
                  </div>
                </div>

                <div className="progress-row">
                  <p>Fashion</p>
                  <div className="progress-bg">
                    <div className="progress-fill fashion">15%</div>
                    <span>12,500 Events</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="right-section">
              <div className="card event-card">
                <h3>Upcoming Event</h3>

                <img
                  src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80"
                  alt="music event"
                />

                <div className="event-info">
                  <h2>Rhythm & Beats Music Festival</h2>
                  <p>Sunset Park, Los Angeles, CA</p>
                  <p>
                    Immerse yourself in electrifying performances by top pop,
                    rock, EDM, and hip-hop artists.
                  </p>

                  <div className="event-bottom">
                    <div>
                      <h4>Apr 20, 2029</h4>
                      <p>12:00 PM - 11:00 PM</p>
                    </div>
                    <button>View Details</button>
                  </div>
                </div>
              </div>

              <div className="card calendar-card">
                <div className="card-header">
                  <h3>March 2029</h3>
                  <div>
                    <button>‹</button>
                    <button>›</button>
                  </div>
                </div>

                <div className="calendar-grid">
                  <span>Su</span>
                  <span>Mo</span>
                  <span>Tu</span>
                  <span>We</span>
                  <span>Th</span>
                  <span>Fr</span>
                  <span>Sa</span>

                  <span className="muted">25</span>
                  <span className="muted">26</span>
                  <span className="muted">27</span>
                  <span className="muted">28</span>
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>

                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                  <span>7</span>
                  <span className="selected">14</span>
                  <span>15</span>
                  <span>16</span>

                  <span>17</span>
                  <span>18</span>
                  <span>19</span>
                  <span>20</span>
                  <span>21</span>
                  <span>22</span>
                  <span>23</span>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );


};
export default Homepage;