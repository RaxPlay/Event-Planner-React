import { useReducer, useState } from 'react'
import './App.css'

const initialState = [{
  id: new Date().getTime(),
  eventName: `Example event`,
  time: `N/A`,
  date: `N/A`
}];

const eventReducer = (state = initialState, action = {}) => {
  switch (action.type) {
    case 'ADD-EVENT': 
      console.log(action.payload);
      return [...state, action.payload];
    case 'DELETE-EVENT': 
      return (
        state.filter(event => event.id != action.payload)
      )
  }
}

export const App = () => {
  const [newState, dispatch] = useReducer(eventReducer, initialState);

  const [time, setTime] = useState('');

  const [eventName, setEventName] = useState('');

  const [date, setDate] = useState('');

  const getTimeFunction = () => {
    setTime(event.target.value);
  }

  const getDateFunction = () => {
    setDate(event.target.value);
  }

  const getEventName = () => {
    setEventName(event.target.value);
  }

  const addEvent = (event) => {
    event.preventDefault();

    if(eventName == '' || time == '' || date == ''){
      return;
    }

    const newEvent = {
      id: new Date().getTime(),
      eventName: `${eventName}`,
      time: `${time}`,
      date: `${date}`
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

  const editEvent = () => {
    const action = () => {
    
    }

    dispatch(action);
  }

  return (
    <>
      <div className='add-event-container'>
        <form action="add-event" onSubmit={addEvent}>
          <input type="text" value={eventName} onChange={getEventName}/>
          <input type="time" value={time} onChange={getTimeFunction}/>
          <input type="date" value={date} onChange={getDateFunction}/>

          <button type='submit' onClick={ addEvent }>
            <i className='fa-solid fa-arrow-right'></i>
          </button>
        </form>
      </div>
      <div className='event-container'>
        {newState.map(event => {
          return(
            <div key={event.id}> 
              <span> {event.eventName} </span>
              <span> on: {event.date} at: {event.time} </span>
              <button className='edit-event-btn' onClick={() => editEvent(event)}>
                <i class="fa-solid fa-pen-to-square"></i>
              </button>
              <button className='delete-event-btn' onClick={() => deleteEvent(event)}>
                🗑️
              </button>
            </div>
          )
        })}
      </div>
    </>
  )
}

/*  
  1. Let users create, edit, and delete events
  2. Integrate a date picker
  3. MAYBE: Sync with google calendar
*/