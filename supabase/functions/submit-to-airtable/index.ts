import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface LeadData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  goals: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const AIRTABLE_API_KEY = Deno.env.get('AIRTABLE_API_KEY');
    const AIRTABLE_BASE_ID = Deno.env.get('AIRTABLE_BASE_ID');
    const AIRTABLE_TABLE_NAME = Deno.env.get('AIRTABLE_TABLE_NAME');

    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE_NAME) {
      console.error('Missing Airtable configuration');
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const leadData: LeadData = await req.json();

    // Validate required fields
    if (!leadData.firstName || !leadData.lastName || !leadData.email || !leadData.phone || !leadData.address) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const createdDate = new Date().toISOString();

    // Map form fields to Airtable columns
    // Note: Only sending text fields that are definitely editable
    // Dropdown/select fields need existing options in Airtable
    const airtableRecord = {
      fields: {
        "Full Name": `${leadData.firstName} ${leadData.lastName}`,
        "Email": leadData.email,
        "Phone": leadData.phone,
        "Address/Location": leadData.address,
        "Project Description": leadData.goals || "",
        "Notes": `Lead submitted via website on ${createdDate}. Goals: ${leadData.goals || 'Not specified'}`,
      }
    };

    console.log('Submitting to Airtable:', { email: leadData.email });

    const airtableUrl = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE_NAME)}`;

    const airtableResponse = await fetch(airtableUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(airtableRecord),
    });

    const responseText = await airtableResponse.text();
    console.log('Airtable response status:', airtableResponse.status);
    console.log('Airtable response:', responseText);

    if (!airtableResponse.ok) {
      console.error('Airtable error:', responseText);
      return new Response(
        JSON.stringify({ error: 'Failed to submit to Airtable', details: responseText }),
        { status: airtableResponse.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const airtableData = JSON.parse(responseText);

    return new Response(
      JSON.stringify({ 
        success: true, 
        recordId: airtableData.id,
        message: 'Lead submitted successfully' 
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in submit-to-airtable function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});