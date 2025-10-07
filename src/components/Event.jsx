import React from 'react';
import { useState } from 'react';

const Event = () => {
    const [val, setval] = useState({
        title: "",
        description: "",
        date: "",
        location: "",
    });
    
    const [list, setlist] = useState([]);

    const handleChange = (e) => {
        setval({ ...val, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setlist([...list, val]);
        setval({
            title: "",
            description: "",
            date: "",
            location: "",
        });
    };

    const handleDelete = (index) => {
        const newList = list.filter((_, i) => i !== index);
        setlist(newList);
    };

    return (
        <div className='flex items-center justify-center'>
            <div className="event-list ">
                <h2 className='text-3xl font-bold text-center my-5'>Event List</h2>
                <div className="data-form">
                    <form> 
                        <input 
                            type="text"
                            name="title"
                            value={val.title}
                            onChange={handleChange}
                            required
                            placeholder='Event Title' 
                            className='border-2 border-black rounded-lg px-3 py-2 m-2'
                        />
                        <input 
                            type="text"
                            name="description"
                            value={val.description}
                            onChange={handleChange}
                            required 
                            placeholder='Event Description' 
                            className='border-2 border-black rounded-lg px-3 py-2 m-2'
                        />
                        <input 
                            type="date"
                            name="date"
                            value={val.date}
                            onChange={handleChange}
                            required 
                            placeholder='Event Date' 
                            className='border-2 border-black rounded-lg px-3 py-2 m-2'
                        />
                        <input 
                            type="text"
                            name="location"
                            value={val.location}
                            onChange={handleChange}
                            required 
                            placeholder='Event Location' 
                            className='border-2 border-black rounded-lg px-3 py-2 m-2'
                        />
                        <button type="submit" onClick={handleSubmit} className='bg-amber-400 px-3 py-2 rounded-2xl font-semibold cursor-pointer'>Add Event</button>
                    </form>
                </div>
                <div className="data-store">
                    {list.map((item, index) => (
                        <div key={index} className="event-item border-2 border-gray-300 rounded-lg p-4 m-4">
                            <h3 className='text-2xl font-bold'>{item.title}</h3>
                            <p>{item.description}</p>
                            <p>{item.date}</p>
                            <p>{item.location}</p>

                            <div className="btn">
                                <button onClick={() => handleDelete(index)} className='bg-black text-white px-3 py-1 mt-3 rounded cursor-pointer'>Delete</button>
                            </div>
                        </div>
                        
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Event;