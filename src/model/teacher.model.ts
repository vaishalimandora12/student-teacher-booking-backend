import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";
import aggregatePaginate from "mongoose-aggregate-paginate-v2";

const TeacherSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      set: (value: string) => value.toLowerCase(),
    },

    specialization: {
      type: String,
      required: true,
    },

    experience: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

TeacherSchema.plugin(mongoosePaginate);
TeacherSchema.plugin(aggregatePaginate);

export const teacherModel: any = mongoose.model("teacher", TeacherSchema);