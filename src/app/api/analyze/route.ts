import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File;
    const subject = formData.get("subject") as string;
    const count = parseInt(formData.get("count") as string, 10);

    if (!image || !subject || !count) {
      return NextResponse.json({ error: "필수 항목이 누락되었습니다." }, { status: 400 });
    }

    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");
    const mimeType = image.type as "image/jpeg" | "image/png" | "image/webp";

    const systemPrompt = `당신은 대한민국 중학교 ${subject} 전문 교육 AI입니다.
학생이 업로드한 문제 사진을 분석하여 정확하고 유익한 학습 자료를 제공합니다.
반드시 JSON 형식으로만 응답하세요.`;

    const userPrompt = `이 문제 사진을 분석하여 다음 JSON 형식으로 응답하세요:

{
  "topic": "이 문제의 주제/단원명 (예: 조선시대의 신분제도)",
  "concepts": [
    "핵심 개념 설명 1",
    "핵심 개념 설명 2",
    "핵심 개념 설명 3",
    "핵심 개념 설명 4",
    "핵심 개념 설명 5"
  ],
  "problems": [
    {
      "question": "유사 문제 내용",
      "options": ["선택지1", "선택지2", "선택지3", "선택지4", "선택지5"],
      "answer": "정답 (객관식이면 번호와 내용, 주관식이면 정답)",
      "explanation": "왜 이것이 정답인지 간략한 설명"
    }
  ],
  "fillInBlanks": [
    {
      "sentence": "빈칸이 ___로 표시된 문장 (핵심 개념 관련)",
      "answer": "빈칸의 정답"
    }
  ]
}

규칙:
- problems 배열에 ${count}개의 유사 문제를 만들어주세요.
- 문제는 업로드한 사진의 문제와 동일한 유형(객관식/주관식)으로 만드세요.
- fillInBlanks는 반드시 10개를 만들어주세요. 해당 단원의 중점 개념을 빈칸으로 구성하세요.
- concepts는 해당 단원의 중점 개념 5가지를 설명하세요.
- JSON 외에 다른 텍스트는 절대 출력하지 마세요.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: `data:${mimeType};base64,${base64}`, detail: "high" },
            },
            { type: "text", text: userPrompt },
          ],
        },
      ],
      max_tokens: 4000,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("GPT 응답이 없습니다.");

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "알 수 없는 오류";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
