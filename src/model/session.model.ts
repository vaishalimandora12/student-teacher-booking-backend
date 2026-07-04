import mongoose, { Schema } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";
import aggregatePaginate from "mongoose-aggregate-paginate-v2";
import { enumType } from "../utils/enum";

const SessionSchema = new mongoose.Schema(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "teacher",
      required: true,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      default: null,
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        enumType.sessionStatus.available,
        enumType.sessionStatus.booked,
        enumType.sessionStatus.completed,
      ],
      default: enumType.sessionStatus.available,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

SessionSchema.plugin(mongoosePaginate);
SessionSchema.plugin(aggregatePaginate);

export const sessionModel: any = mongoose.model("session", SessionSchema);