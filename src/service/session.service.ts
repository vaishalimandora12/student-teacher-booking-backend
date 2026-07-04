import * as db from "../model/_index";
import { enumType } from "../utils/enum";
import mongoose from "mongoose";

class sessionService {
  async create(payload: Object) {
    try {
      return await db.sessionModel.create(payload);
    } catch (error) {
      throw error;
    }
  }

  async findOne(payload: Object) {
    try {
      return await db.sessionModel.findOne(payload);
    } catch (error) {
      throw error;
    }
  }

async getAvailableSessions(dateTimestamp: string,option?: { page: Number; limit: Number }) {
    const startOfDay = new Date(dateTimestamp);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(dateTimestamp);
    endOfDay.setHours(23, 59, 59, 999);

    return await db.sessionModel.aggregatePaginate([
      {
        $match: {
            status: "AVAILABLE",
            startTime: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        }
      },
      {
        $lookup: {
          from: "teachers",
          localField: "teacherId",
          foreignField: "_id",
          as: "teacher",
        },
      },
      {
        $unwind: "$teacher",
      },
      {
        $sort: {
          startTime: 1,
        },
      },
      {
        $project: {
          _id: 1,
          startTime: 1,
          endTime: 1,
          status: 1,
          teacherId: "$teacher._id",
          teacherName: "$teacher.fullName",
          teacherEmail: "$teacher.email",
          teacherPhone: "$teacher.phone",
        },
      },
    ],option);
  }

async updateSession(query: Object, payload: Object) {
   return await db.sessionModel.updateOne(query,payload);
 }

async getUserSessions(userId: string) {
  const now = new Date();
  return await db.sessionModel.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $lookup: {
        from: "teachers",
        localField: "teacherId",
        foreignField: "_id",
        as: "teacher",
      },
    },
    {
      $unwind: "$teacher",
    },

    {
      $project: {
        _id: 1,
        startTime: 1,
        endTime: 1,
        status: 1,
        completedAt: 1,
        teacher: {
          _id: "$teacher._id",
          fullName: "$teacher.fullName",
          email: "$teacher.email",
        },
      },
    },
    {
      $facet: {
        upcoming: [
          {
            $match: {
              status: "BOOKED",
              startTime: { $gte: now },
            },
          },
          { $sort: { startTime: 1 } },
        ],

        completed: [
          {
            $match: {
              $or: [
                { status: "COMPLETED" },
                {
                  status: "BOOKED",
                  endTime: { $lt: now },
                },
              ],
            },
          },
          { $sort: { endTime: -1 } },
        ],
      },
    },
  ]);
}
}

export const SessionService = new sessionService();