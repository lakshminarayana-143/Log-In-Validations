import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
    return (
        <div style={{padding: '20px', backgroundColor: 'e8f4fd'}}>
            <h1>📊 Dashboard</h1>
            <p>Welcome to your trading account!</p>
            
            <div style={{
                padding: '20px', 
                border: '2px solid blue', 
                borderRadius: '10px',
                margin: '20px 0'
            }}>
                <h2>💰 Your Balance</h2>
                <p style={{fontSize: '30px', color: 'green'}}>₹1,50,000</p>
            </div>
            
            <div style={{marginTop: '30px'}}>
                <h3>🔗 Quick Links:</h3>
                <Link 
                    to="/portfolio" 
                    style={{
                        display: 'inline-block',
                        padding: '10px 20px',
                        backgroundColor: 'blue',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                        margin: '5px'
                    }}
                >
                    💼 View Portfolio
                </Link>
                
                <Link 
                    to="/orders" 
                    style={{
                        display: 'inline-block',
                        padding: '10px 20px',
                        backgroundColor: 'green',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                        margin: '5px'
                    }}
                >
                    📋 View Orders
                </Link>
            </div>
        </div>
    );
}

export default Dashboard;