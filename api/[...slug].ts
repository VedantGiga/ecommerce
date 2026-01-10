import { NextRequest, NextResponse } from 'next/server';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import Razorpay from 'razorpay';
import nodemailer from 'nodemailer';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Import your server logic here
// ... (copy from server/index.ts)

export default async function handler(req: NextRequest) {
  return new Promise((resolve) => {
    app(req as any, {
      end: (data: any) => resolve(NextResponse.json(data)),
      json: (data: any) => resolve(NextResponse.json(data)),
      status: (code: number) => ({ json: (data: any) => resolve(NextResponse.json(data, { status: code })) })
    } as any, () => {});
  });
}