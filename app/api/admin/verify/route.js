import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    // Check if admin session cookie exists
    const adminSession = request.cookies.get('admin_session');
    
    if (adminSession && adminSession.value === '1') {
      return NextResponse.json({ 
        success: true, 
        authenticated: true 
      });
    } else {
      return NextResponse.json(
        { success: true, authenticated: false }
      );
    }
  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { success: false, authenticated: false },
      { status: 500 }
    );
  }
}