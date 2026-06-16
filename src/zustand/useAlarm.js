import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAlarm = create(persist(
    (set)=>({
        alarms:[],
        setAlarms: (payload)=>set((state)=>({
            alarms:[...state.alarms, payload]
        })),
        deleteAlarms:(id)=>set((state)=>({
           alarms:state.alarms.filter((alarm)=>
             alarm.id !== id)
        })),
        updateAlarms:(id,payload)=>set((state)=>({
           alarms:state.alarms.map((alarm)=>{
            if(alarm.id === id){
                return {
                    ...alarm,
                    ...payload
                }
            } else {
                return alarm
            }
           })
        }))
    }),
    {name:"alarm"}
))