import React, { useEffect, useState } from "react";
import "animate.css";
import { Plus, Trash2 } from "lucide-react";
import { Button, DatePicker, Form, Input, Modal, Switch } from "antd";
import { useAlarm } from "./zustand/useAlarm";
import { nanoid } from "nanoid";
import { useForm } from "antd/es/form/Form";
import moment from "moment";

const audio = new Audio("/sound/alarm.mp3")
audio.loop = true

const App = () => {
  const[count,setCount] = useState(0);
  const[form] =Form.useForm()
const[open,setOpen] = useState(false)
const{alarms,setAlarms,deleteAlarms,updateAlarms} = useAlarm()
const[updateCount,setUpdateCount] = useState(0)

  const createAlarm=(values)=>{
    values.datetime = values.datetime.toDate()
    values.id = nanoid()
    values.status = "on"
    values.triggered = false
  setAlarms(values)
  message.success("Alarm set successfully!")
  handleClose()
  setUpdateCount(updateCount + 1)
  }
  const handleClose=()=>{
    setOpen(false)
    form.resetFields()
  }
  const onOffAlarm=(value,id)=>{
    const payload={
      status: value ? "on" : "off"
    }
  updateAlarms(id,payload)
  }

  useEffect(()=>{
    if(alarms.length === 0)
      return 
   const interval =  setInterval(()=>{
    const now = moment()
     alarms.forEach((alarm)=>{
     if(alarm.status === "on" && !alarm.triggered && moment(alarm.datetime).isSameOrBefore(now)){
      audio.play()
      updateAlarms(alarm.id,{
        triggered:true,
        status:'off'
      })
     }
     })
    },1000)
    return()=>{
      clearInterval(interval)
    }
  },[])
  
  return (
    <div className="bg-gray-200 min-h-screen py-12">
      <div className="bg-white w-7/12 mx-auto shadow-lg animate__animated animate__fadeIn">
        <img src="/image/clock.jpeg" className="rounded-t-xl p-2 w-full" />
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-center bg-slate-900 p-4 rounded-lg">
            <h1 className="text-3xl font-bold text-white">Alarm</h1>
            <button onClick={()=>setOpen(true)}
             className="flex items-center justify-center px-4 py-2 bg-green-600 hover:bg-green-600 transition duration-300 active:scale-80 text-white rounded font-medium">
              <Plus className="w-3 h-3" />
              Add Alarm To Click
            </button>
          </div>

          <div className="grid grid-cols-2 bg-gray-100 p-4 rounded-lg gap-5">
           {
            alarms.fill(0).map((item,index)=>(
              <div key={index} className="bg-white rounded-lg p-4 shadow">
               <div className="flex items-center justify-center">
               <h1 className="text-xl font-medium">{moment(item.datetime).format('hh:mm:ss A')}</h1>
               <Switch 
               defaultChecked={item.status === "on"}
               checkedChildren="ON"
               unCheckedChildren="OFF"
               onChange={(v)=>onOffAlarm(v,item.id)}
               />
               </div>
               <div>
               <p className="text-gray-400 text-[13px]">{moment(item.datetime).format('MMM DD, YYYY')}</p>
               </div>
               <div className="flex items-center justify-center">
               <h1>{item.title}</h1>
               <Button onClick={()=>deleteAlarms(item.id)}
               type="primary" danger size="small" icon={<Trash2 className="w-3 h-3"/>}>Delete</Button>
               </div>
              </div>
            ))
           }
          </div>

        </div>
      </div>
      <Modal open={open} footer={null} title="New Alarm" onCancel={handleClose}>
      <Form layout="vertical" onFinish={createAlarm} 
      form={form}>
      <Form.Item 
      name="title"
      rules={[{required:true}]}>
      <Input 
      placeholder="Alarm Reminder"
      size="large"
      />
      </Form.Item>

       <Form.Item 
      name="datetime"
      rules={[{required:true}]}>
      <DatePicker showTime size="large" className="w-full"/>
      </Form.Item>
       <Form.Item>
       <Button type="primary" htmlType="submit" size="large">Submit</Button>
       </Form.Item>
      </Form>
      </Modal>
    </div>
  );
};

export default App;
