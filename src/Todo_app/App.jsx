import { Component, useState } from 'react';
import './App.css'
import Lists from './components/Lists';
import Form from './components/Form';

export default function App(){

    const initialTodoData = localStorage.getItem('todoData') ? JSON.parse(localStorage.getItem('todoData')) : []

    const [todoData, setTodoData] = useState(initialTodoData)
    const [value,setValue] = useState('')
    // state = {
    //     todoData: [
    //         {
    //             id: "1",
    //             title: "공부하기",
    //             completed: true,

    //         },
    //         {
    //             id: "2",
    //             title: "청소하기",
    //             completed: false,

    //         }
    //     ],
    //     value: '',
    // }
     const handleSubmit = (e) => {
        e.preventDefault()
        let newTodo ={
            id: Date.now(),
            title: value,
            completed: false,
        }
        setTodoData([...todoData, newTodo])
        localStorage.setItem('todoData', JSON.stringify([...todoData,newTodo]))
        setValue('')
    }

        return(
            <div className='container'>
                <div className='todoBlock'>
                    <div className='title'>
                        <h1>할 일 목록</h1>
                    </div>

                    <Lists 
                    todoData={todoData}
                    setTodoData={setTodoData}
                    />

                    <Form 
                    handleSubmit = {handleSubmit}
                    value={value}
                    setValue={setValue}
                    />

                    {/* <form style={{display: 'flex'}} onSubmit={handleSubmit}>
                        <input
                        type='text'
                        name='value'
                        style={{flex:'10', padding: '5px'}}
                        placeholder='할 일을 입력하세요'
                        value={value}
                        onChange={handleChange}
                        />
                        <input 
                        type='submit'
                        value='입력'
                        className ='btn'
                        style={{flex: '1'}}
                        />
                    </form> */}
                    {/* <div style={this.getStyle()}>
                        <input type='checkbox' defaultChecked={false}/>
                        공부하기
                        <button style={this.btnStyle}>X</button>
                    </div>
                    <div style={this.getStyle()}>
                        <input type='checkbox' defaultChecked={false}/>
                        청소하기
                        <button style={this.btnStyle}>X</button>
                    </div> */}

                </div>
            </div>
        )
}