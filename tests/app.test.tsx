import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { AirWingPrepModal } from '../src/components/AirWingPrepModal';
import { ArmamentModal } from '../src/components/ArmamentModal';
import { BattleLogModal } from '../src/components/BattleLogModal';
import { BriefingModal } from '../src/components/BriefingModal';
import { CodexModal } from '../src/components/CodexModal';
import { DockyardModal } from '../src/components/DockyardModal';
import { GameOverModal } from '../src/components/GameOverModal';
import { FrameGuard } from '../src/game/frameGuard';
import { ERAS, newBattle } from './sim';

const nothing = () => undefined;

describe('screens', () => {
  it('starts on the main menu with both modes', () => {
    const html = renderToString(<App />);
    expect(html).toContain('開始獨立戰役');
    expect(html).toContain('開始劇情戰役');
  });

  it('opens a battle on the briefing with the HUD behind it', () => {
    const html = renderToString(<App initialScreen="battle" />);
    expect(html).toContain('立即投入作戰');
    expect(html).toContain('特遣艦隊 RTS');
  });

  it.each(ERAS)('opens every dialog in %s', (era) => {
    const e = newBattle(era);
    const intel = e.sectorIntel;
    const dialogs = {
      briefing: <BriefingModal isOpen onClose={nothing} intel={intel} onStart={nothing} onQuickStart={nothing} />,
      airWing: <AirWingPrepModal isOpen onClose={nothing} era={era} intel={intel} onConfirmLoadout={nothing} />,
      armament: <ArmamentModal isOpen onClose={nothing} era={era} activePayloads={e.activePayloads} onSelectPayload={nothing} />,
      codex: <CodexModal isOpen onClose={nothing} era={era} />,
      dockyard: <DockyardModal isOpen onClose={nothing} era={era} onSetEra={nothing} />,
      battleLog: (
        <BattleLogModal isOpen onClose={nothing} combatLogs={e.combatLogs} casualties={e.casualties} resourceState={e.getResourceState()} era={era} />
      ),
      gameOver: (
        <GameOverModal isVictory={false} score={e.score} intel={intel} outcome={e.outcome} casualties={e.casualties} onNextSector={nothing} onRestart={nothing} />
      ),
    };
    for (const [name, dialog] of Object.entries(dialogs)) expect(renderToString(dialog).length, name).toBeGreaterThan(300);
  });
});

describe('FrameGuard', () => {
  it('survives a bad frame and gives up only on a run of them', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(nothing);
    const broken = vi.fn();
    const guard = new FrameGuard(broken, 3);
    const boom = () => {
      throw new Error('boom');
    };
    expect(guard.run('update', boom)).toBe(false);
    expect(guard.run('update', boom)).toBe(false);
    expect(guard.run('update', nothing)).toBe(true); // a good frame resets the count
    guard.run('update', boom);
    guard.run('update', boom);
    expect(broken).not.toHaveBeenCalled();
    guard.run('update', boom);
    expect(broken).toHaveBeenCalledOnce();
    expect(log).toHaveBeenCalledOnce(); // the same error is logged once, not sixty times a second
    log.mockRestore();
  });
});
