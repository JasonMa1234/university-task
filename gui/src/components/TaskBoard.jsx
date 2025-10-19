import React, {useEffect, useState} from "react";
import axios from "axios";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Paper, TextField, Button, Grid, Card, CardContent } from "@mui/material";
import { v4 as uuidv4 } from "uuid";

const API = axios.create({ baseURL: "http://localhost:4000" });

function columnKey(status){ return status; }

export default function TaskBoard(){
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(()=>{ fetchTasks(); }, []);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  }

  const addTask = async () => {
    if(!title) return;
    const newTask = {
      id: uuidv4(),
      title,
      description: "",
      due_date: null,
      status: "todo",
      assignee: null,
      order_index: tasks.length + 1
    };
    await API.post("/tasks", newTask);
    setTitle("");
    fetchTasks();
  }

  const onDragEnd = async (result) => {
    if(!result.destination) return;
    const id = result.draggableId;
    const destStatus = result.destination.droppableId;
    // optimistic update
    const t = tasks.find(x=>x.id===id);
    const updated = {...t, status: destStatus};
    await API.put(`/tasks/${id}`, updated);
    // reorder indexes simply by fetching and reassigning order_index
    fetchTasks();
  }

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  }

  const columns = {
    "todo": { title: "To Do" },
    "in-progress": { title: "In Progress" },
    "done": { title: "Done" }
  };

  const grouped = { "todo": [], "in-progress": [], "done": [] };
  tasks.forEach(t => (grouped[t.status] || grouped["todo"]).push(t));
  // sort by order_index
  for(const k of Object.keys(grouped)) grouped[k].sort((a,b)=> (a.order_index||0)-(b.order_index||0));

  return (
    <div>
      <Paper style={{padding:12, marginBottom:12}}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={9}>
            <TextField fullWidth label="New task title" value={title} onChange={e=>setTitle(e.target.value)} />
          </Grid>
          <Grid item xs={3}>
            <Button variant="contained" onClick={addTask}>Add Task</Button>
          </Grid>
        </Grid>
      </Paper>

      <DragDropContext onDragEnd={onDragEnd}>
        <Grid container spacing={2}>
          {Object.keys(columns).map(colKey => (
            <Grid item xs={4} key={colKey}>
              <h3>{columns[colKey].title}</h3>
              <Droppable droppableId={colKey}>
                {(provided)=>(
                  <div ref={provided.innerRef} {...provided.droppableProps} style={{minHeight:200}}>
                    {grouped[colKey].map((task, index)=>(
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(prov)=>(
                          <Card ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps} style={{marginBottom:8}}>
                            <CardContent>
                              <strong>{task.title}</strong>
                              <div style={{fontSize:12, color:"#666"}}>{task.assignee || ""} {task.due_date ? " — due " + new Date(task.due_date).toLocaleDateString() : ""}</div>
                              <div style={{marginTop:8}}>
                                <Button size="small" onClick={()=>deleteTask(task.id)}>Delete</Button>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </Grid>
          ))}
        </Grid>
      </DragDropContext>
    </div>
  )
}
