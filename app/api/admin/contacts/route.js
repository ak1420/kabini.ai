import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const dataDir = path.join(process.cwd(), 'data');
    const logFile = path.join(dataDir, 'contact-submissions.json');
    
    // Check if file exists
    if (!fs.existsSync(logFile)) {
      return NextResponse.json({
        success: true,
        submissions: [],
        stats: { total: 0, today: 0, thisWeek: 0, latest: null },
        total: 0
      });
    }

    // Read the file
    const fileContent = fs.readFileSync(logFile, 'utf8');
    const submissions = JSON.parse(fileContent);

    // Calculate stats
    const today = new Date().toDateString();
    const thisWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const stats = {
      total: submissions.length,
      today: submissions.filter(s => new Date(s.timestamp).toDateString() === today).length,
      thisWeek: submissions.filter(s => new Date(s.timestamp) >= thisWeek).length,
      latest: submissions[0] || null
    };

    return NextResponse.json({
      success: true,
      submissions,
      stats,
      total: submissions.length
    });

  } catch (error) {
    console.error('Error reading contact submissions:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to load contact submissions',
        submissions: [],
        stats: { total: 0, today: 0, thisWeek: 0, latest: null }
      },
      { status: 500 }
    );
  }
}