import React from 'react';
import { useState } from 'react';

const Control = () => {
    const [val, setval] = useState({
        name: "",
        age: "",
        gender: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        message: ""
    });

    const handleChange = (e) => {
        setval({ ...val, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(val);
    };

    return (
        <div>
            <h2 className='text-3xl font-bold text-center my-5'>Control Form</h2>
            <div className="control-form flex mt-10 justify-center items-center">
                <form className="left" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Name: </label>
                        <input 
                            type="text" 
                            id="name"
                            name="name"
                            value={val.name}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="age">Age: </label>
                        <input 
                            type="number"
                            id="age"
                            name="age"
                            value={val.age}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="gender">Gender: </label>
                        <select 
                            id="gender"
                            name="gender"
                            value={val.gender}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="email">Email: </label>
                        <input 
                            type="email"
                            id="email"
                            name="email"
                            value={val.email}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="phone">Phone: </label>
                        <input 
                            type="tel"
                            id="phone"
                            name="phone"
                            value={val.phone}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="address">Address: </label>
                        <input 
                            type="text"
                            id="address"
                            name="address"
                            value={val.address}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="city">City: </label>
                        <input 
                            type="text"
                            id="city"
                            name="city"
                            value={val.city}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="state">State: </label>
                        <input 
                            type="text"
                            id="state"
                            name="state"
                            value={val.state}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="zip">Zip: </label>
                        <input 
                            type="text"
                            id="zip"
                            name="zip"
                            value={val.zip}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="country">Country: </label>
                        <input 
                            type="text"
                            id="country"
                            name="country"
                            value={val.country}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <div>
                        <label htmlFor="message">Message: </label>
                        <textarea 
                            id="message"
                            name="message"
                            value={val.message}
                            onChange={handleChange}
                            required 
                        />
                    </div>

                    <button type="submit" className='bg-amber-400 px-3 py-2 rounded-2xl font-semibold cursor-pointer'>Submit</button>
                </form>

                <div className="right">
                    <label>Name: {val.name}</label> <br />
                    <label>Age: {val.age}</label> <br />
                    <label>Gender: {val.gender}</label> <br />
                    <label>Email: {val.email}</label> <br />
                    <label>Phone: {val.phone}</label> <br />   
                    <label>Address: {val.address}</label> <br />
                    <label>City: {val.city}</label> <br />
                    <label>State: {val.state}</label> <br />
                    <label>Zip: {val.zip}</label> <br />
                    <label>Country: {val.country}</label> <br />
                    <label>Message: {val.message}</label> <br />
                </div>
            </div>
        </div>
    );
};

export default Control;