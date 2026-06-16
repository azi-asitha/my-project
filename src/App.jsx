import { useState } from "react";

const App = () => {
  const [tasks,setTasks]=useState([]);
  const [taskText,setTaskText]=useState("");
  const [search,setSearch]=useState("");
  const [editId,setEditId]=useState(null);

  const handleSubmit = (e) =>{
    e.preventDefault();
     
    if (!taskText.trim()){
      alert("Enter a task");
      return;
    }
    if(editId){
      setTasks(tasks.map((task)=>task.id === editId ? {...task,text:taskText}:task));
      setEditId(null);
    }else{
      const newTask ={
        id:Date.now(),
        text:taskText,
        completed:false,
      };
      setTasks([...tasks,newTask]);
    }
    setTaskText("");
  };
  const handleDelete = (id) =>{
    setTasks(tasks.filter((task)=>task.id !==id));
  } ;
  const handleEdit = (task) =>{
    setTaskText(task.text);
    setEditId(task.id);
  };
  const handleComplete = (id)=>{
    setTasks(
      tasks.map((task)=>task.id === id ? {...task,completed: !task.completed}:task)
    );
  };
  const filteredTasks = tasks.filter((task)=>task.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{padding:"20px"}}> 
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Enter Task" value={taskText} onChange={(e)=>setTaskText(e.target.value)}/>
      <button type="submit">
        {editId? "Update Task" : "Add Task"}
      </button>
      </form>
     <br />
     <input type="text" placeholder="Search Task" value={search} onChange={(e)=>setSearch(e.target.value)}/>
     <ul>
      {filteredTasks.map((task)=>(
        <li key={task.id}>
          <span style={{textDecoration: task.completed ?"line-through":"none",}}>
        {task.text}
          </span>
        <button onClick={()=>handleComplete(task.id)}>
           {task.completed ? "undo":"Done"}
        </button>
        <button onClick={()=> handleEdit(task)}>Edit</button>
        <button onClick={()=>handleDelete(task.id)}>Delete</button>
        </li>
      ))}
     </ul>
    </div>
  );
};

export default App;