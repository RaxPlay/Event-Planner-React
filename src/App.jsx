import { useReducer, useState, useEffect } from 'react'
import './App.css'
import { getItem, setItem } from './components/localStorage';

const initialState = [{
  id: new Date().getTime(),
  eventName: `Example event`,
  time: `N/A`,
  date: `N/A`
}];

const eventReducer = (state = initialState, action = {}) => {
  switch (action.type) {
    case 'ADD-EVENT': 
      return [...state, action.payload];
    case 'DELETE-EVENT': 
      return (
        state.filter(event => event.id != action.payload)
      )
    /*case 'EDIT-EVENT': 
      return action.payload*/
  }
}

export const App = () => {
  /*
  const [isEditing, setIsEditing] = useState(false);
  */
  const [newState, dispatch] = useReducer(eventReducer, initialState);

  const [eventName, setEventName] = useState('')
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  const getEventName = () => {
    event.preventDefault();
    setEventName(event.target.value);
  }
  const getTime = () => {
    setTime(event.target.value);
  }
  const getDate = () => {
    event.preventDefault();
    setDate(event.target.value);
  }

  const addEvent = (event) => {
    event.preventDefault();

    if(eventName == '' || time == '' || date == ''){
      console.error("Please fill all the inputs.");
      alert('Please fill all the inputs.');
      return
    }

    const newEvent = {
      id: new Date().getTime(),
      eventName: eventName,
      time: time,
      date: date
    };

    const action = {
      type: 'ADD-EVENT',
      payload: newEvent,
    };
    
    dispatch(action);
  } 

  const deleteEvent = ( {id} ) => {
    const action = {
      type: 'DELETE-EVENT',
      payload: id
    };

    dispatch(action);
  }

  /*
  const editEvent = ({eventName, date, time}) => {
    const turnToEditMode = () => {
      if(!isEditing){
        setIsEditing(true);
      }
      else {
        setIsEditing(false);
      }
    }

    const action = {
      type: "EDIT-EVENT",
      payload: turnToEditMode
    }

    dispatch(action);
  }
  */

  return (
    <>
      <h1>Event-Manager</h1>

      <div className="form-container">  
        <div id='add-event-container'>
          <form action="add-event" onSubmit={addEvent}>
            <input type="text" value={eventName} onChange={(getEventName)}/>
            <input type="time" value={time} onChange={getTime}/>
            <input type="date" value={date} onChange={getDate}/>

            <button type='submit' onClick={ addEvent }>
              <i className='fa-solid fa-arrow-right'></i>
            </button>
          </form>
        </div>  
      </div>
        <div id='events-container'>
          {newState.map(event => {
            return(
              <div key={event.id} id='event'> 
                <div className='event-name-cont'>
                  <span> {event.eventName} </span>
                </div>
                <div>
                  <span> on: {event.date} at: {event.time} </span>
                </div>
                <div className='event-buttons-container'>
                  <button className='edit-event-btn' onClick={() => editEvent(event)}>
                    <i className="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button className='delete-event-btn' onClick={() => deleteEvent(event)}>
                    🗑️
                  </button>
                </div>
              </div>
            )
          })}
        </div>
    </>
  )
}

/*  
  1. Edit events
  2. Saving events to localStorage.
*/