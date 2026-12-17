import { useState } from 'react';
import { Server, Layers, CheckCircle2, Cpu } from 'lucide-react';

const codeTabs = {
  backend: {
    filename: 'BookingController.java',
    lang: 'Spring Boot',
    lines: [
      { tokens: [{ type: 'annotation', text: '@RestController' }] },
      {
        tokens: [
          { type: 'annotation', text: '@RequestMapping' },
          { type: 'punctuation', text: '(' },
          { type: 'string', text: '"/api/v1/rooms"' },
          { type: 'punctuation', text: ')' },
        ],
      },
      {
        tokens: [
          { type: 'keyword', text: 'public class ' },
          { type: 'class', text: 'BookingController ' },
          { type: 'punctuation', text: '{' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'annotation', text: '@GetMapping' },
          { type: 'punctuation', text: '(' },
          { type: 'string', text: '"/available"' },
          { type: 'punctuation', text: ')' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'keyword', text: 'public ' },
          { type: 'class', text: 'ResponseEntity' },
          { type: 'punctuation', text: '<' },
          { type: 'class', text: 'List' },
          { type: 'punctuation', text: '<' },
          { type: 'class', text: 'RoomDTO' },
          { type: 'punctuation', text: '>> ' },
          { type: 'method', text: 'getAvailable' },
          { type: 'punctuation', text: '() {' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '    ' },
          { type: 'keyword', text: 'return ' },
          { type: 'class', text: 'ResponseEntity' },
          { type: 'punctuation', text: '.' },
          { type: 'method', text: 'ok' },
          { type: 'punctuation', text: '(' },
          { type: 'variable', text: 'roomService' },
          { type: 'punctuation', text: '.' },
          { type: 'method', text: 'findAvailable' },
          { type: 'punctuation', text: '());' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'punctuation', text: '}' },
        ],
      },
      { tokens: [{ type: 'punctuation', text: '}' }] },
    ],
  },
  frontend: {
    filename: 'useRoomSchedule.js',
    lang: 'React',
    lines: [
      {
        tokens: [
          { type: 'keyword', text: 'export function ' },
          { type: 'method', text: 'useRoomSchedule' },
          { type: 'punctuation', text: '(date) {' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'keyword', text: 'const ' },
          { type: 'punctuation', text: '[' },
          { type: 'variable', text: 'rooms' },
          { type: 'punctuation', text: ', ' },
          { type: 'method', text: 'setRooms' },
          { type: 'punctuation', text: '] = ' },
          { type: 'method', text: 'useState' },
          { type: 'punctuation', text: '([]);' },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'method', text: 'useEffect' },
          { type: 'punctuation', text: '(() => {' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '    ' },
          { type: 'method', text: 'fetch' },
          { type: 'punctuation', text: '(' },
          { type: 'string', text: '`/api/v1/rooms/available?date=${date}`' },
          { type: 'punctuation', text: ')' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '      .' },
          { type: 'method', text: 'then' },
          { type: 'punctuation', text: '((' },
          { type: 'variable', text: 'res' },
          { type: 'punctuation', text: ') => ' },
          { type: 'variable', text: 'res' },
          { type: 'punctuation', text: '.' },
          { type: 'method', text: 'json' },
          { type: 'punctuation', text: '())' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '      .' },
          { type: 'method', text: 'then' },
          { type: 'punctuation', text: '(' },
          { type: 'method', text: 'setRooms' },
          { type: 'punctuation', text: ');' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'punctuation', text: '}, [date]);' },
        ],
      },
      {
        tokens: [
          { type: 'indent', text: '  ' },
          { type: 'keyword', text: 'return ' },
          { type: 'variable', text: 'rooms' },
          { type: 'punctuation', text: ';' },
        ],
      },
      { tokens: [{ type: 'punctuation', text: '}' }] },
    ],
  },
};

export default function CodingIllustration() {
  const [activeTab, setActiveTab] = useState('backend');
  const current = codeTabs[activeTab];

  return (
    <div className="code-visual" aria-label="Interactive full stack code illustration">
      <div className="code-visual__glow" aria-hidden="true" />

      {/* Floating Architecture Pill Top */}
      <div className="code-float code-float--top">
        <span className="code-float__icon code-float__icon--blue">
          <Server size={15} />
        </span>
        <div>
          <span className="code-float__label">REST API</span>
          <span className="code-float__meta">200 OK • 42ms</span>
        </div>
      </div>

      {/* Main Editor Card */}
      <div className="code-window">
        <div className="code-window__header">
          <div className="code-window__dots" aria-hidden="true">
            <span className="dot dot--red" />
            <span className="dot dot--yellow" />
            <span className="dot dot--green" />
          </div>

          <div className="code-window__tabs" role="tablist" aria-label="Code preview tabs">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'backend'}
              className={`code-tab ${activeTab === 'backend' ? 'code-tab--active' : ''}`}
              onClick={() => setActiveTab('backend')}
            >
              BookingController.java
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'frontend'}
              className={`code-tab ${activeTab === 'frontend' ? 'code-tab--active' : ''}`}
              onClick={() => setActiveTab('frontend')}
            >
              useRoomSchedule.js
            </button>
          </div>
        </div>

        <div className="code-window__body" role="tabpanel">
          {current.lines.map((line, index) => (
            <div key={index} className="code-line">
              <span className="code-line__number">{index + 1}</span>
              <span className="code-line__content">
                {line.tokens.length === 0 ? (
                  '\u00A0'
                ) : (
                  line.tokens.map((token, tIdx) => (
                    <span key={tIdx} className={`token--${token.type}`}>
                      {token.text}
                    </span>
                  ))
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="code-window__footer">
          <span className="code-status">
            <CheckCircle2 size={14} />
            Build Passing
          </span>
          <span className="code-meta">{current.lang} • UTF-8</span>
        </div>
      </div>

      {/* Floating Architecture Pill Bottom */}
      <div className="code-float code-float--bottom">
        <span className="code-float__icon code-float__icon--purple">
          <Layers size={15} />
        </span>
        <div>
          <span className="code-float__label">Full Stack</span>
          <span className="code-float__meta">React + Spring Boot</span>
        </div>
        <Cpu size={14} className="code-float__spark" />
      </div>
    </div>
  );
}
