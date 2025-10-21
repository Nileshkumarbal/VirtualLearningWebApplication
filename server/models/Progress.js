import mongoose from "mongoose";
const schema=mongoose.Schema(
    {
        course:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Courses",
        },
        completedLectures:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Lecture",
        }
    ],
    user:{
        type:mongoose.Schema.Types.ObjectId,
            ref:"User",
    }

    },
    {
        timestamps:true,
    }
)
export const Progress=mongoose.model("progress",schema)