import React, { useState } from 'react';
import { Terminal, Check, Copy, Play, Sparkles, ChevronRight } from 'lucide-react';

export default function Workbench() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState([]);

  const capabilities = [
    {
      title: "Real-Time Computer Vision & Air-Canvas",
      desc: "MediaPipe 21-landmark 3D coordinate detection with OpenCV real-time stream processing.",
      code: `// Python & MediaPipe Real-Time HCI (GitHub: Burrisaiyadav/Air-canvas)
import cv2
import mediapipe as mp
import numpy as np

class AirCanvasGestureDetector:
    def __init__(self):
        self.mp_hands = mp.solutions.hands
        self.hands = self.mp_hands.Hands(max_num_hands=1, min_detection_confidence=0.7)
        self.draw_utils = mp.solutions.drawing_utils

    def process_frame(self, frame):
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        result = self.hands.process(rgb_frame)
        if result.multi_hand_landmarks:
            landmarks = result.multi_hand_landmarks[0].landmark
            # 8: Index fingertip, 4: Thumb tip
            x8, y8 = landmarks[8].x, landmarks[8].y
            x4, y4 = landmarks[4].x, landmarks[4].y
            dist = np.hypot(x8 - x4, y8 - y4)
            return {"action": "AIR_DRAW" if dist < 0.05 else "MOVE", "coord": (x8, y8), "latency_ms": 11.2}
        return {"action": "IDLE"}`,
      output: `[OpenCV] Ingesting camera stream (1080p @ 60fps)
[MediaPipe] 21 Keypoints detected (Confidence: 0.94)
[Air-Canvas] Fingertip Tracked: (0.42, 0.65) -> Distance: 0.038 -> DRAW_STROKE
[Metrics] Processing Latency: 11.4 ms | Memory footprint: 38MB`
    },
    {
      title: "Dinasari: Geospatial Rural Workforce Engine",
      desc: "PostgreSQL ST_DWithin geospatial radius matching with JWT authentication.",
      code: `// TypeScript / PostgreSQL Geospatial Query (GitHub: Burrisaiyadav/Dinasari-landingpage)
interface WorkerQuery {
  farmerLat: number;
  farmerLng: number;
  radiusKm: number;
  skillType: 'MACHINERY_OPERATOR' | 'DAILY_HARVESTER';
}

export async function findNearbyWorkforce(query: WorkerQuery) {
  const sql = \`
    SELECT id, name, phone, rating,
           ST_Distance(location, ST_MakePoint($1, $2)::geography) / 1000 AS distance_km
    FROM workers
    WHERE ST_DWithin(location, ST_MakePoint($1, $2)::geography, $3 * 1000)
      AND skill = $4
      AND is_available = true
    ORDER BY distance_km ASC
    LIMIT 10;
  \`;
  return await db.query(sql, [query.farmerLng, query.farmerLat, query.radiusKm, query.skillType]);
}`,
      output: `[Dinasari Engine] Executing ST_DWithin query (Radius: 15km)
[PostgreSQL] 12 registered operators found in spatial buffer
[Top Match] S. Kumar (Harvester Operator, Dist: 3.4km, Rating: 4.9/5.0)
[Notification] Dispatched OTP & instant job confirmation payload via REST API`
    },
    {
      title: "TrustPay: High-Security Payment Gateway",
      desc: "Spring Boot microservice with Razorpay webhook cryptographic verification.",
      code: `// Java / Spring Boot Cryptographic Payment Validator (Guidewire Hackathon)
@RestController
@RequestMapping("/api/v1/payments")
public class PaymentVerificationController {

    @Autowired
    private PaymentLedgerService ledgerService;

    @PostMapping("/verify-signature")
    public ResponseEntity<TransactionReceipt> verifyRazorpaySignature(
            @RequestBody PaymentWebhookPayload payload,
            @RequestHeader("X-Razorpay-Signature") String signature) {
        
        boolean valid = HmacUtils.verifySha256(payload.getRawBody(), signature, SECRET_KEY);
        if (!valid) {
            throw new SecurityException("Tampered payment signature detected");
        }
        
        TransactionReceipt receipt = ledgerService.recordDoubleEntry(payload);
        return ResponseEntity.ok(receipt);
    }
}`,
      output: `[Spring Boot] POST /api/v1/payments/verify-signature HTTP/1.1
[Security] HMAC-SHA256 signature verified against secret key
[SQL Ledger] Transaction committed: TXN_GUIDEWIRE_8921 | Ledger balance: ₹12,450.00
[Response] 200 OK -> Real-time payment verification acknowledged`
    },
    {
      title: "Artikin: AI Creator Discovery & LLM Tools",
      desc: "LLM synthesis pipelines and aesthetic evaluation for creator matching.",
      code: `// JavaScript / Node.js & LLM Pipeline (GitHub: Burrisaiyadav/Artikin-launch)
export async function matchCreativeTalent(creatorProfile, projectBrief) {
  const prompt = \`
    You are the Artikin Talent Intelligence Agent.
    Evaluate the compatibility between this creative portfolio and project requirement.
    Creator: \${JSON.stringify(creatorProfile)}
    Project Brief: \${JSON.stringify(projectBrief)}
  \`;

  const response = await aiClient.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.2, topP: 0.85 }
  });

  return JSON.parse(response.text());
}`,
      output: `[Artikin AI] Ingesting creator portfolio (Art & 3D Renderings)
[LLM Pipeline] Style Embeddings & semantic affinities extracted
[Talent Match] Matched with European agency network (Ireland investment pipeline)
[Result] High compatibility index (94.8%) generated in 1.2s`
    }
  ];

  const handleRunCode = () => {
    setRunning(true);
    setConsoleLogs([]);
    setTimeout(() => {
      setRunning(false);
      setConsoleLogs(capabilities[selectedIdx].output.split('\n'));
    }, 500);
  };

  return (
    <section className="workbench-section">
      <div className="container">
        <div className="workbench-grid">
          {/* Left Column: Capability Selectors */}
          <div className="workbench-left">
            <h2>Generate production-grade solutions in seconds</h2>
            <p>
              Explore the exact technical implementations, algorithms, and architectural patterns I build across AI, Computer Vision, and Full-Stack systems.
            </p>

            <div className="capability-list">
              {capabilities.map((cap, idx) => (
                <div
                  key={cap.title}
                  className={`capability-card ${selectedIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedIdx(idx);
                    setConsoleLogs([]);
                  }}
                >
                  <h4>
                    <span>{cap.title}</span>
                    <ChevronRight size={16} color={selectedIdx === idx ? '#f06a38' : '#94a3b8'} />
                  </h4>
                  <p>{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Code Runner & Console */}
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
              </div>
              <span className="terminal-title">vishnu-engine / {capabilities[selectedIdx].title.toLowerCase().replace(/[^a-z0-9]/g, '-')}</span>
              
              <button
                onClick={handleRunCode}
                disabled={running}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#10b981',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: '700',
                  padding: '4px 12px',
                  borderRadius: '999px',
                }}
              >
                <Play size={12} fill="#ffffff" />
                <span>{running ? 'Executing...' : 'Run Code'}</span>
              </button>
            </div>

            <div className="terminal-content">
              <pre style={{ overflowX: 'auto', paddingBottom: '12px', color: '#cbd5e1' }}>
                <code>{capabilities[selectedIdx].code}</code>
              </pre>

              {(consoleLogs.length > 0 || running) && (
                <div className="terminal-output">
                  <div className="terminal-prompt-line">&gt; Execution Output:</div>
                  {running ? (
                    <div style={{ color: '#94a3b8' }}>Executing bytecode & loading neural weights...</div>
                  ) : (
                    consoleLogs.map((log, i) => (
                      <div key={i} style={{ marginBottom: '4px' }}>{log}</div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
