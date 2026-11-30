document.addEventListener('DOMContentLoaded', function () {
    const spirits = {
                mallow: { name: 'Mallow', form: 'kindling', sprite: 'https://uploads.onecompiler.io/457avz6hb/1794909526363/image_1794909536247.png', type: 'Kindling spirit', power: 4, color: 'soft light' },
        cinder: { name: 'Cinder', form: 'ember', sprite: '', type: 'Ember spirit', power: 6, color: 'quick fire' },
        ripple: { name: 'Ripple', form: 'tide', sprite: '', type: 'Tide spirit', power: 4, color: 'flowing water' },
        slate: { name: 'Slate', form: 'slate', type: 'Stone spirit', power: 5 },
        vellum: { name: 'Vellum', form: 'vellum', type: 'Memory spirit', power: 6 },
        thimble: { name: 'Thimble', form: 'thimble', type: 'Stitch spirit', power: 5 },
        bramble: { name: 'Bramble', form: 'bramble', type: 'Thorn spirit', power: 7 },
        penny: { name: 'Penny', form: 'penny', type: 'Keepsake spirit', power: 6 },
        marzipan: { name: 'Marzipan', form: 'marzipan', type: 'Pantry spirit', power: 5 },
        pepper: { name: 'Pepper', form: 'pepper', type: 'Spice spirit', power: 7 },
        kettle: { name: 'Kettle', form: 'kettle', type: 'Steam spirit', power: 6 },
        sugar: { name: 'Sugar', form: 'sugar', type: 'Sweet spirit', power: 5 },
        rivet: { name: 'Rivet', form: 'rivet', type: 'Workshop spirit', power: 7 },
        piston: { name: 'Piston', form: 'piston', type: 'Engine spirit', power: 8 },
        copper: { name: 'Copper', form: 'copper', type: 'Metal spirit', power: 6 },
        static: { name: 'Static', form: 'static', type: 'Signal spirit', power: 7 },
        soot: { name: 'Soot', form: 'soot', type: 'Ash spirit', power: 8 },
        marrow: { name: 'Marrow', form: 'marrow', type: 'Bone spirit', power: 7 },
        candlewick: { name: 'Candlewick', form: 'candlewick', type: 'Wax spirit', power: 6 },
        echo: { name: 'Echo', form: 'echo', type: 'Resonance spirit', power: 8 },
        moth: { name: 'Moth', form: 'moth', type: 'Dust spirit', power: 6 }
    };
    const spiritMoves = {
        mallow: { move: 'Lantern Drift', shot: 'kindling', color: '#bda3ff', shots: 3, spread: .06, speed: .8, special: 'Hearthflare', enemyPattern: 'split' },
        cinder: { move: 'Cinder Comet', shot: 'ember', color: '#ff7955', shots: 2, spread: .12, speed: 1.05, special: 'Furnace Burst', enemyPattern: 'triple' },
        ripple: { move: 'Tidal Ribbon', shot: 'tide', color: '#62d9f5', shots: 4, spread: .18, speed: .72, special: 'Undertow', enemyPattern: 'burst' },
        slate: { move: 'Stone Skip', shot: 'slate', color: '#aeb8c0', shots: 1, spread: 0, speed: .65, special: 'Quarry Drop', enemyPattern: 'slam' },
        vellum: { move: 'Page Spiral', shot: 'vellum', color: '#f0d9a7', shots: 3, spread: .28, speed: .9, special: 'Story Storm', enemyPattern: 'fan' },
        thimble: { move: 'Needle Stitch', shot: 'thimble', color: '#f27ca3', shots: 5, spread: .04, speed: 1.2, special: 'Silver Seam', enemyPattern: 'needle' },
        bramble: { move: 'Briar Whip', shot: 'bramble', color: '#85c46b', shots: 2, spread: .22, speed: .7, special: 'Thorn Crown', enemyPattern: 'thorn' },
        penny: { move: 'Lucky Ricochet', shot: 'penny', color: '#ffd05c', shots: 3, spread: .14, speed: 1.1, special: 'Jackpot', enemyPattern: 'ricochet' },
        marzipan: { move: 'Nougat Puff', shot: 'marzipan', color: '#e9b783', shots: 2, spread: .32, speed: .68, special: 'Sugar Cloud', enemyPattern: 'puff' },
        pepper: { move: 'Pepper Flurry', shot: 'pepper', color: '#ff6848', shots: 4, spread: .24, speed: 1, special: 'Scoville Storm', enemyPattern: 'burst' },
        kettle: { move: 'Whistling Jet', shot: 'kettle', color: '#d9f1ef', shots: 1, spread: 0, speed: 1.3, special: 'Boiling Geyser', enemyPattern: 'steam' },
        sugar: { move: 'Syrup Snare', shot: 'sugar', color: '#ffc7df', shots: 3, spread: .1, speed: .55, special: 'Candy Cascade', enemyPattern: 'syrup' },
        rivet: { move: 'Rivet Ricochet', shot: 'rivet', color: '#9bd1a8', shots: 2, spread: .08, speed: .95, special: 'Bolt Barrage', enemyPattern: 'ricochet' },
        piston: { move: 'Piston Punch', shot: 'piston', color: '#e59562', shots: 1, spread: 0, speed: .55, special: 'Pressure Slam', enemyPattern: 'slam' },
        copper: { move: 'Copper Chime', shot: 'copper', color: '#f4a76d', shots: 3, spread: .2, speed: .82, special: 'Resonant Ring', enemyPattern: 'ring' },
        static: { move: 'Static Skip', shot: 'static', color: '#e9e269', shots: 4, spread: .08, speed: 1.15, special: 'Thunder Thread', enemyPattern: 'zigzag' },
        soot: { move: 'Soot Swirl', shot: 'soot', color: '#aaa0b7', shots: 2, spread: .34, speed: .62, special: 'Blackout', enemyPattern: 'smoke' },
        marrow: { move: 'Bone Rattle', shot: 'marrow', color: '#e3d7c4', shots: 3, spread: .16, speed: .76, special: 'Ossuary Roar', enemyPattern: 'rattle' },
        candlewick: { move: 'Wick Spark', shot: 'candlewick', color: '#ffbe61', shots: 2, spread: .05, speed: .9, special: 'Waxen Sun', enemyPattern: 'flare' },
        echo: { move: 'Echo Pulse', shot: 'echo', color: '#91bce8', shots: 3, spread: .3, speed: .72, special: 'Reverb Wave', enemyPattern: 'echo' },
        moth: { move: 'Dustwing Sweep', shot: 'moth', color: '#d8cfb8', shots: 4, spread: .26, speed: .85, special: 'Moonlit Swarm', enemyPattern: 'sweep' }
    };
    Object.keys(spiritMoves).forEach(key => Object.assign(spirits[key], spiritMoves[key]));
    const state = {
        spirit: null, collectedSpirits: [], x: 50, y: 51, bond: 12, hp: 30, maxHp: 30, level: 1, currentRoom: 'living', followDirection: 'down',
        battle: false, battleIntro: false, battleIntroTimer: null, battleReturnTimer: null, enemyHp: 24, enemyMaxHp: 24, enemyName: 'Gloam Bat', enemyEmoji: '🦇',
        exploreKeys: {}, exploreFrame: null, exploreLastTime: 0,
        dodging: false, captured: false, battleX: 18, jumpHeight: 0, jumpVelocity: 0,
        crouching: false, dashTime: 0, dashDirection: -1, attackPhase: 'idle', attackTimer: 1.4, attackTargetX: 18,
        enemyPower: 4, enemyShot: '💜', enemyAttack: 'shadow bolt', projectiles: [],
        allyProjectiles: [], allyBurstLeft: 0, allyBurstTimer: 0, allyShotDamage: 0,
        pendingEnemyShots: [],
        enemyX: 76, enemyBottom: 48, enemyTargetX: 76, enemyTargetBottom: 48, enemyMoveTimer: 2,
        enemyPatternIndex: 0, enemyPattern: 'split',
        burstShotsLeft: 0, burstTimer: 0, keys: {},
                abilityReadyAt: 0, specialReadyAt: 0, specialChargeTimer: null, spiritAttackCount: 0, facing: 1, battleLoop: null,
        commandUntil: 0,
        currentWild: null, encounterCooldownUntil: 0,
        started: false, phase: 'intro', starterGhosts: []

    };


        const $ = id => document.getElementById(id);
    function characterMarkup(kind, identity = '') {
        if (kind === 'person') {
            return '<span class="character-art person-art" aria-hidden="true"><span class="person-head"><i class="person-eye left"></i><i class="person-eye right"></i></span><span class="person-arm left"></span><span class="person-arm right"></span><span class="person-body"></span><span class="person-leg left"></span><span class="person-leg right"></span></span>';
        }
        const spiritForms = ['bat', 'ember', 'tide', 'moss', 'slate', 'vellum', 'thimble', 'bramble', 'penny', 'marzipan', 'pepper', 'kettle', 'sugar', 'rivet', 'piston', 'copper', 'static', 'soot', 'marrow', 'candlewick', 'echo', 'moth'];
        const className = spiritForms.includes(kind) ? kind : 'kindling';
        const wings = kind === 'bat' ? '<span class="bat-wing left"></span><span class="bat-wing right"></span>' : '';
        const identityClass = identity ? ' spirit-' + identity : '';
        const starterDetails = {
            mallow: '<span class="spirit-detail mallow-toast"></span>',
            cinder: '<span class="spirit-detail cinder-flame"></span>',
            ripple: '<i class="spirit-detail ripple-drop drop-left"></i><i class="spirit-detail ripple-drop drop-right"></i>'
        }[identity] || '';
        return '<span class="character-art spirit-character ' + className + identityClass + '" aria-hidden="true">' + wings + '<span class="spirit-body"></span>' + starterDetails + '<i class="spirit-eye left"></i><i class="spirit-eye right"></i><i class="spirit-mouth"></i></span>';
    }
    function setSpiritSprite(element, sprite, fallback, identity = '') {
        element.innerHTML = characterMarkup(fallback || '👻', identity);
    }
    function setPerson(element) {
        element.innerHTML = characterMarkup('person');
    }
    const expressionTimers = new WeakMap();
    function setSpiritExpression(element, expression, duration = 700) {
        if (!element) return;
        const character = element.querySelector('.spirit-character');
        if (!character) return;
        const previousTimer = expressionTimers.get(character);
        if (previousTimer) window.clearTimeout(previousTimer);
        character.classList.remove('angry', 'eyes-closed', 'hurt', 'worried', 'sad');
        if (expression) character.classList.add(expression);
        if (expression && duration > 0) {
            expressionTimers.set(character, window.setTimeout(() => {
                character.classList.remove(expression);
                expressionTimers.delete(character);
            }, duration));
        }
    }
    const player = $('player');
    const companion = $('companion');
    setPerson(player);
    setPerson($('room-player'));
    setPerson($('battle-player'));
    const starterPositions = [
        { key: 'mallow', x: 38, y: 55 },
        { key: 'cinder', x: 50, y: 55 },
        { key: 'ripple', x: 62, y: 55 }
    ];
    starterPositions.forEach(({ key, x, y }) => {
        const starter = spirits[key];
        const ghost = document.createElement('div');
        ghost.className = 'actor starter-ghost hidden';
        ghost.style.left = x + '%';
        ghost.style.top = y + '%';
        ghost.setAttribute('aria-label', starter.name + ', starter spirit');
        ghost.innerHTML = characterMarkup(starter.form, key) + '<span class="starter-ghost-name">' + starter.name + '</span>';
        $('scene').appendChild(ghost);
        state.starterGhosts.push({ key, x, y, element: ghost });
    });

    const wildSpirits = [
        { key: 'slate', room: 'library', hp: 25, attack: 'stone pulse' },
        { key: 'vellum', room: 'library', hp: 22, attack: 'paper gust' },
        { key: 'thimble', room: 'library', hp: 26, attack: 'needle flash' },
        { key: 'bramble', room: 'library', hp: 29, attack: 'thorn lash' },
        { key: 'penny', room: 'kitchen', hp: 24, attack: 'coin flick' },
        { key: 'marzipan', room: 'kitchen', hp: 23, attack: 'sugar puff' },
        { key: 'pepper', room: 'kitchen', hp: 30, attack: 'spice burst' },
        { key: 'kettle', room: 'kitchen', hp: 27, attack: 'steam jet' },
        { key: 'sugar', room: 'kitchen', hp: 22, attack: 'syrup snap' },
        { key: 'rivet', room: 'garage', hp: 28, attack: 'iron spark' },
        { key: 'piston', room: 'garage', hp: 32, attack: 'pressure wave' },
        { key: 'copper', room: 'garage', hp: 26, attack: 'metal ring' },
        { key: 'static', room: 'garage', hp: 29, attack: 'static arc' },
        { key: 'soot', room: 'basement', hp: 31, attack: 'cinder cloud' },
        { key: 'marrow', room: 'basement', hp: 34, attack: 'bone rattle' },
        { key: 'candlewick', room: 'basement', hp: 28, attack: 'wax flare' },
        { key: 'echo', room: 'basement', hp: 33, attack: 'echoing pulse' },
        { key: 'moth', room: 'basement', hp: 27, attack: 'dust sweep' }
            ].map((entry, index) => {
        const spirit = spirits[entry.key];
        return { ...spirit, ...entry, name: spirit.name, form: spirit.form, power: spirit.power, shot: '', x: 25 + (index % 4) * 16, y: 30 + Math.floor(index / 4) * 18 };
    });
    let roamTimer;
    let toastTimer;

    async function saveRequest(action, data) {
        const options = { method: action === 'load' ? 'GET' : 'POST', credentials: 'same-origin', headers: {} };
        if (data) {
            options.headers['Content-Type'] = 'application/json';
            options.body = JSON.stringify(data);
        }
        const response = await fetch('index.php?action=' + action, options);
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.error || 'The server could not complete the save request.');
        return result;
    }

    async function updateContinueButton() {
        const button = $('continue-game-button');
        button.disabled = true;
        try {
            const result = await saveRequest('load');
            button.classList.toggle('hidden', !result.save);
            if (!result.save) $('title-status').textContent = '';
        } catch (error) {
            button.classList.add('hidden');
            $('title-status').textContent = error.message;
        } finally {
            button.disabled = false;
        }
    }

    async function saveGame() {
        if (!state.started) {
            $('save-status').textContent = 'Start the adventure before saving.';
            return;
        }
        const button = $('save-progress-button');
        button.disabled = true;
        $('save-status').textContent = 'Saving progress to the server…';
        const saved = {
            version: 1,
            phase: state.phase,
            currentRoom: state.currentRoom,
            x: state.x,
            y: state.y,
            followDirection: state.followDirection,
            spiritKey: Object.keys(spirits).find(key => spirits[key] === state.spirit) || null,
            collectedSpirits: state.collectedSpirits,
            bond: state.bond,
            hp: state.hp,
            maxHp: state.maxHp,
            level: state.level,
            wildPositions: wildSpirits.map(wild => ({ key: wild.key, x: wild.x, y: wild.y }))
        };
        try {
            await saveRequest('save', saved);
            $('save-status').textContent = 'Progress saved to the game server.';
            await updateContinueButton();
        } catch (error) {
            $('save-status').textContent = 'Could not save: ' + error.message;
        } finally {
            button.disabled = false;
        }
    }

    function restoreSavedGame(saved) {
        const rooms = ['living', 'library', 'kitchen', 'garage', 'basement'];
        state.started = true;
        state.phase = saved.phase;
        state.currentRoom = rooms.includes(saved.currentRoom) ? saved.currentRoom : 'living';
        state.x = Number.isFinite(saved.x) ? Math.max(7, Math.min(91, saved.x)) : 50;
        state.y = Number.isFinite(saved.y) ? Math.max(13, Math.min(88, saved.y)) : 51;
        state.followDirection = ['up', 'down', 'left', 'right'].includes(saved.followDirection) ? saved.followDirection : 'down';
        state.collectedSpirits = Array.isArray(saved.collectedSpirits) ? saved.collectedSpirits.filter(key => spirits[key]) : [];
        state.bond = Number.isFinite(saved.bond) ? Math.max(0, Math.min(100, saved.bond)) : 12;
        state.maxHp = Number.isFinite(saved.maxHp) ? Math.max(1, saved.maxHp) : 30;
        state.hp = Number.isFinite(saved.hp) ? Math.max(1, Math.min(state.maxHp, saved.hp)) : state.maxHp;
        state.level = saved.level === 2 ? 2 : 1;
        state.spirit = null;

        if (Array.isArray(saved.wildPositions)) {
            saved.wildPositions.forEach(position => {
                const wild = wildSpirits.find(entry => entry.key === position.key);
                if (wild && Number.isFinite(position.x) && Number.isFinite(position.y)) {
                    wild.x = Math.max(12, Math.min(88, position.x));
                    wild.y = Math.max(18, Math.min(84, position.y));
                    wild.element.style.left = wild.x + '%';
                    wild.element.style.top = wild.y + '%';
                }
            });
        }

        const spiritKey = saved.spiritKey && spirits[saved.spiritKey] ? saved.spiritKey : null;
        if (spiritKey) chooseSpirit(spiritKey);
        state.collectedSpirits = Array.isArray(saved.collectedSpirits) ? saved.collectedSpirits.filter(key => spirits[key]) : [];
        if (spiritKey && !state.collectedSpirits.includes(spiritKey)) state.collectedSpirits.push(spiritKey);
        state.x = Number.isFinite(saved.x) ? Math.max(7, Math.min(91, saved.x)) : 50;
        state.y = Number.isFinite(saved.y) ? Math.max(13, Math.min(88, saved.y)) : 51;
        state.currentRoom = rooms.includes(saved.currentRoom) ? saved.currentRoom : 'living';
        state.bond = Number.isFinite(saved.bond) ? Math.max(0, Math.min(100, saved.bond)) : 12;
        state.hp = Number.isFinite(saved.hp) ? Math.max(1, Math.min(state.maxHp, saved.hp)) : state.maxHp;
        state.level = saved.level === 2 ? 2 : 1;

        $('title-overlay').classList.add('hidden');
        $('intro-overlay').classList.add('hidden');
        $('battle-overlay').classList.add('hidden');
        $('room-overlay').classList.add('hidden');
        $('save-dock').classList.remove('hidden');
        $('mode-badge').textContent = 'SAFE PLACE';
        player.classList.remove('hidden');
        state.starterGhosts.forEach(ghost => ghost.element.classList.toggle('hidden', Boolean(spiritKey)));
        if (spiritKey) {
            companion.classList.remove('hidden');
            $('scene').classList.add('selection-room');
            $('spirit-type').textContent = state.spirit.type + ' · Lv. ' + state.level + (state.level === 2 ? ' · Awakened' : '');
            $('dex-count').textContent = state.collectedSpirits.length + ' / 20 spirits';
        } else {
            companion.classList.add('hidden');
            $('empty-spirit').classList.remove('hidden');
            $('spirit-details').classList.add('hidden');
            $('pet-button').disabled = true;
            $('snack-button').disabled = true;
            $('room-button').disabled = true;
        }
        if (state.phase === 'adventure' && spiritKey) {
            $('scene').classList.remove('selection-room');
            updateHouseRoom();
            if (!roamTimer) roamTimer = setInterval(roamWildSpirits, 100);
            $('position-label').textContent = state.currentRoom[0].toUpperCase() + state.currentRoom.slice(1) + ' · explore the room';
        } else {
            $('scene').classList.add('selection-room');
            $('scene').querySelector('.room-label').textContent = spiritKey ? 'LIVING ROOM' : 'STARTER ROOM';
            wildSpirits.forEach(wild => wild.element.classList.add('hidden'));
            $('position-label').textContent = spiritKey ? 'Starter room · approach the front door' : 'Approach a starter spirit and interact';
        }
        updateActors();
        updateStats();
        updateWorldAction();
        updateContinueButton();
    }



    wildSpirits.forEach((wild, index) => {
        const ghost = document.createElement('div');
        ghost.className = 'actor wild-ghost hidden';
        setSpiritSprite(ghost, '', wild.form, wild.key);
        ghost.title = wild.name;
        ghost.setAttribute('aria-label', 'Wild spirit ' + wild.name);
        ghost.style.left = wild.x + '%';
        ghost.style.top = wild.y + '%';
        $('scene').appendChild(ghost);
        wild.element = ghost;
    });


    setSpiritSprite($('title-spirit'), '', 'kindling', 'mallow');
    setPerson($('title-player'));
    window.addEventListener('keydown', event => {
        const titleOverlay = $('title-overlay');
        const prompt = $('title-prompt');
        if (titleOverlay.classList.contains('hidden') || prompt.classList.contains('hidden')) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        prompt.classList.add('hidden');
        $('title-menu').classList.remove('hidden');
    }, true);
    updateContinueButton();
    $('continue-game-button').addEventListener('click', async () => {
        const button = $('continue-game-button');
        button.disabled = true;
        $('title-status').textContent = 'Loading your saved adventure…';
        try {
            const result = await saveRequest('load');
            if (result.save) restoreSavedGame(result.save);
            else $('title-status').textContent = 'No saved adventure was found on the server.';
        } catch (error) {
            $('title-status').textContent = error.message;
        } finally {
            button.disabled = false;
        }
    });
    $('new-game-button').addEventListener('click', async () => {
        $('new-game-button').disabled = true;
        try {
            await saveRequest('delete');
            $('title-status').textContent = '';
        } catch (error) {
            $('title-status').textContent = 'Could not clear the previous server save: ' + error.message;
        }
        $('continue-game-button').classList.add('hidden');
        $('save-dock').classList.add('hidden');
        $('title-overlay').classList.add('hidden');
        $('intro-overlay').classList.remove('hidden');
        $('new-game-button').disabled = false;
    });
    $('save-icon').addEventListener('click', () => {
        $('save-status').textContent = '';
        $('save-overlay').classList.remove('hidden');
    });
    $('save-progress-button').addEventListener('click', saveGame);
    $('close-save-button').addEventListener('click', () => $('save-overlay').classList.add('hidden'));
    $('save-overlay').addEventListener('click', event => {
        if (event.target === $('save-overlay')) $('save-overlay').classList.add('hidden');
    });
    $('exit-game-button').addEventListener('click', () => {
        $('title-status').textContent = 'Closing the game…';
        window.close();
        window.setTimeout(() => {
            if (!$('title-overlay').classList.contains('hidden')) {
                $('title-status').textContent = 'Your browser did not allow this tab to close. You can close it normally.';
            }
        }, 150);
    });
    $('begin-game-button').addEventListener('click', beginStarterRoom);
    $('world-action').addEventListener('click', interactWorld);
    $('pet-button').addEventListener('click', petSpirit);
    $('snack-button').addEventListener('click', giveTreat);
    $('room-companion').addEventListener('click', petSpirit);
    let roomMoodTimer;
    document.querySelectorAll('.explore-pad [data-dir]').forEach(button => {
        const direction = button.dataset.dir;
        const press = event => {
            event.preventDefault();
            if (!state.started || state.battle || !$('room-overlay').classList.contains('hidden')) return;
            state.exploreKeys[direction] = true;
            startExploreMovement();
            if (event.pointerId !== undefined) button.setPointerCapture(event.pointerId);
        };
        const release = () => {
            delete state.exploreKeys[direction];
            if (!Object.keys(state.exploreKeys).length) stopExploreMovement();
        };
        button.addEventListener('pointerdown', press);
        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('lostpointercapture', release);
        button.addEventListener('click', event => {
            if (event.detail === 0) {
                const moves = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
                movePlayer(...moves[direction]);
            }
        });
    });
    document.querySelectorAll('.battle-pad [data-battle-key]').forEach(button => {
        const key = button.dataset.battleKey;
        const release = () => { delete state.keys[key]; };
        button.addEventListener('pointerdown', event => {
            event.preventDefault();
            if (!state.battle) return;
            state.keys[key] = true;
            button.setPointerCapture(event.pointerId);
        });
        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('lostpointercapture', release);
    });
    document.querySelectorAll('.battle-pad [data-battle-action]').forEach(button => {
        const action = button.dataset.battleAction;
        if (action === 'crouch') {
            const release = () => { delete state.keys.s; };
            button.addEventListener('pointerdown', event => {
                event.preventDefault();
                if (!state.battle) return;
                state.keys.s = true;
                button.setPointerCapture(event.pointerId);
            });
            button.addEventListener('pointerup', release);
            button.addEventListener('pointercancel', release);
            button.addEventListener('lostpointercapture', release);
        } else {
            button.addEventListener('pointerdown', event => {
                event.preventDefault();
                if (!state.battle) return;
                if (action === 'jump' && state.jumpHeight === 0 && state.jumpVelocity <= 0) state.jumpVelocity = 10;
                if (action === 'dash') dash();
            });
        }
    });
         $('room-button').addEventListener('click', () => {
         if (state.spirit && !state.battle) $('room-overlay').classList.remove('hidden');
     });
     $('companion-toggle').addEventListener('click', () => {
         const collapsed = $('companion-card').classList.toggle('collapsed');
         $('companion-toggle').setAttribute('aria-expanded', String(!collapsed));
         $('companion-toggle').textContent = collapsed ? 'Expand' : 'Minimize';
     });
    $('leave-room-button').addEventListener('click', () => $('room-overlay').classList.add('hidden'));
            $('battle-button').addEventListener('click', startBattle);
    function bindBattleAction(button, action) {
        button.addEventListener('pointerdown', event => {
            if (event.button !== 0) return;
            event.preventDefault();
            action();
        });
        button.addEventListener('click', event => {
            // Preserve keyboard and assistive-technology activation; pointer input fires on pointerdown.
            if (event.detail === 0) action();
        });
    }
    bindBattleAction($('attack-button'), spiritAttack);
    bindBattleAction($('special-button'), specialAttack);
    $('capture-button').addEventListener('click', attemptCapture);
    $('leave-button').addEventListener('click', finishBattle);
    $('return-button').addEventListener('click', finishBattle);


    document.addEventListener('keydown', event => {
        if (event.isTrusted && !event.metaKey && !event.ctrlKey && !event.altKey) {
            document.body.classList.add('keyboard-active');
        }
        if (!state.started || !$('intro-overlay').classList.contains('hidden') || !$('room-overlay').classList.contains('hidden')) return;
        if (state.battle) {
            const key = event.key.toLowerCase();
            if (['a', 'd', 'w', 's', ' ', 'f', 'e'].includes(key) || event.key.startsWith('Arrow')) event.preventDefault();
            state.keys[key] = true;
            if (event.key.startsWith('Arrow')) state.keys[event.key] = true;
            if ((key === 'w' || event.key === 'ArrowUp') && !event.repeat && state.jumpHeight === 0 && state.jumpVelocity <= 0) state.jumpVelocity = 10;
            if (key === ' ' && !event.repeat) dash();
                        if (key === 'f' && !event.repeat) spiritAttack();
            if (key === 'e' && !event.repeat) specialAttack();
            return;
        }
        if ((event.key.toLowerCase() === 'e' || event.key === 'Enter') && !event.repeat) {
            event.preventDefault();
            interactWorld();
            return;
        }
        const directions = {
            ArrowUp: 'up', w: 'up',
            ArrowDown: 'down', s: 'down',
            ArrowLeft: 'left', a: 'left',
            ArrowRight: 'right', d: 'right'
        };
        const direction = directions[event.key] || directions[event.key.toLowerCase()];
        if (direction) {
            event.preventDefault();
            state.exploreKeys[direction] = true;
            startExploreMovement();
        }
    });
    document.addEventListener('keyup', event => {
        const key = event.key.toLowerCase();
        delete state.keys[key];
        delete state.keys[event.key];
        const directions = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
        delete state.exploreKeys[directions[key]];
        if (!Object.keys(state.exploreKeys).length) stopExploreMovement();
        if (key === 's' || event.key === 'ArrowDown') setCrouch(false);
    });
    window.addEventListener('blur', () => {
        state.exploreKeys = {};
        stopExploreMovement();
    });
    function beginStarterRoom() {
        state.started = true;
        $('save-dock').classList.remove('hidden');
        state.phase = 'starter';
        state.currentRoom = 'living';
        state.x = 50;
        state.y = 82;
        $('intro-overlay').classList.add('hidden');
        $('scene').classList.add('selection-room');
        $('scene').querySelector('.room-label').textContent = 'STARTER ROOM';
        player.classList.remove('hidden');
        state.starterGhosts.forEach(ghost => ghost.element.classList.remove('hidden'));
        $('position-label').textContent = 'Approach a starter spirit and interact';
        updateActors();
        updateWorldAction();
    }

    function getNearbyStarter() {
        let nearest = null;
        let nearestDistance = Infinity;
        state.starterGhosts.forEach(ghost => {
            if (ghost.element.classList.contains('hidden')) return;
            const distance = Math.hypot(ghost.x - state.x, ghost.y - state.y);
            if (distance < nearestDistance) {
                nearest = ghost;
                nearestDistance = distance;
            }
        });
        return nearestDistance < 15 ? nearest : null;
    }

    function chooseSpirit(key) {
        const selected = spirits[key];
        if (!selected || state.spirit) return;
        state.spirit = selected;
        state.collectedSpirits = Array.from(new Set([...state.collectedSpirits, key]));
        state.starterGhosts.forEach(ghost => ghost.element.classList.add('hidden'));
        $('empty-spirit').classList.add('hidden');
        $('spirit-details').classList.remove('hidden');
        player.classList.remove('hidden');
        companion.classList.remove('hidden');
        wildSpirits.forEach(wild => wild.element.classList.add('hidden'));
        if (!roamTimer) roamTimer = setInterval(roamWildSpirits, 100);
        $('pet-button').disabled = false;
        $('snack-button').disabled = false;
        $('room-button').disabled = false;
        $('scene').classList.add('selection-room');
        $('scene').querySelector('.room-label').textContent = 'LIVING ROOM';
                 const spiritKey = Object.keys(spirits).find(key => spirits[key] === state.spirit) || 'mallow';
         setSpiritSprite($('spirit-avatar'), state.spirit.sprite, state.spirit.form, spiritKey);
        $('dex-count').textContent = state.collectedSpirits.length + ' / 20 spirits';
        $('companion-card').classList.remove('collapsed');
        $('companion-toggle').setAttribute('aria-expanded', 'true');
        $('companion-toggle').textContent = 'Minimize';
        $('spirit-name').textContent = state.spirit.name;
        $('spirit-type').textContent = state.spirit.type + ' · Lv. 1';
                setSpiritSprite($('battle-companion'), state.spirit.sprite, state.spirit.form, spiritKey);
        setSpiritSprite($('room-companion'), state.spirit.sprite, state.spirit.form, spiritKey);
        $('ally-name').textContent = state.spirit.name;
        setSpiritSprite(companion, state.spirit.sprite, state.spirit.form, spiritKey);
        updateActors();
        updateStats();
        showGameMessage(state.spirit.name + ' chose you, too. Take them to the front door to begin your adventure.');
        $('position-label').textContent = 'Starter room · approach the front door';
        updateWorldAction();
    }

    function interactWorld() {
        if (!state.started || state.battle) return;
        if (state.phase === 'starter') {
            const near = getNearbyStarter();
            if (near) {
                chooseSpirit(near.key);
            } else if (!state.spirit) {
                showGameMessage('Come closer to one of the three spirits to choose it.');
            } else if (state.x > 80 && state.y > 35 && state.y < 70) {
                state.phase = 'adventure';
                state.currentRoom = 'living';
                state.x = 50;
                state.y = 51;
                $('scene').classList.remove('selection-room');
                $('scene').querySelector('.room-label').textContent = 'LIVING ROOM';
                updateHouseRoom();
                if (!roamTimer) roamTimer = setInterval(roamWildSpirits, 100);
                $('position-label').textContent = 'Living room · explore the connected rooms';
                showGameMessage('You step through the front door into the house.');
                updateActors();
                updateWorldAction();
            } else if (state.spirit) {
                showGameMessage('Walk to the front door on the right and interact to enter.');
            }
        } else if (state.phase === 'adventure' && state.currentRoom === 'living' && state.x > 80 && state.y > 35 && state.y < 70) {
            showGameMessage('The front door leads outside. Explore the side door to find the library.');
        } else if (state.phase === 'adventure' && state.x < 11 && state.y > 35 && state.y < 70) {
            travelThroughDoor('left');
        } else if (state.phase === 'adventure' && state.x > 89 && state.y > 35 && state.y < 70 && state.currentRoom !== 'living') {
            travelThroughDoor('right');
        }
    }

    function updateWorldAction() {
        const action = $('world-action');
        let label = '';
        if (!state.started || state.battle) {
            action.classList.add('hidden');
            return;
        }
        if (state.phase === 'starter') {
            const near = getNearbyStarter();
            if (near) label = 'Choose ' + spirits[near.key].name;
            else if (state.spirit && state.x > 80 && state.y > 35 && state.y < 70) label = 'Enter adventure';
        }
        action.textContent = label ? label + ' (E)' : 'Interact (E)';
        action.classList.toggle('hidden', !label);
    }

    function startExploreMovement() {
        if (state.exploreFrame !== null) return;
        state.exploreLastTime = 0;
        state.exploreFrame = requestAnimationFrame(updateExploreMovement);
    }

    function stopExploreMovement() {
        if (state.exploreFrame !== null) cancelAnimationFrame(state.exploreFrame);
        state.exploreFrame = null;
        state.exploreLastTime = 0;
        player.classList.remove('walking', 'walking-up', 'walking-down', 'walking-left', 'walking-right');
    }

    function updateExploreMovement(time) {
        state.exploreFrame = null;
        if (!state.started || state.battle || !$('room-overlay').classList.contains('hidden') || !Object.keys(state.exploreKeys).length) {
            stopExploreMovement();
            return;
        }
        const elapsed = state.exploreLastTime ? Math.min((time - state.exploreLastTime) / 1000, 0.05) : 0;
        state.exploreLastTime = time;
        let dx = (state.exploreKeys.right ? 1 : 0) - (state.exploreKeys.left ? 1 : 0);
        let dy = (state.exploreKeys.down ? 1 : 0) - (state.exploreKeys.up ? 1 : 0);
        if (dx && dy) { dx *= Math.SQRT1_2; dy *= Math.SQRT1_2; }
        const speed = 18;
        if (elapsed && (dx || dy)) movePlayer(dx * speed * elapsed, dy * speed * elapsed);
        state.exploreFrame = requestAnimationFrame(updateExploreMovement);
    }

    function movePlayer(dx, dy) {
        if (!state.started || state.battle) return;
        state.x = Math.max(7, Math.min(91, state.x + dx));
        state.y = Math.max(13, Math.min(88, state.y + dy));
        const direction = Math.abs(dx) > Math.abs(dy)
            ? (dx < 0 ? 'left' : 'right')
            : (dy < 0 ? 'up' : 'down');
        state.followDirection = direction;
        updateActors();
        player.classList.remove('facing-up', 'facing-down', 'facing-left', 'facing-right', 'walking-up', 'walking-down', 'walking-left', 'walking-right');
        player.classList.add('facing-' + direction, 'walking', 'walking-' + direction);
        window.clearTimeout(player.walkTimer);
        player.walkTimer = window.setTimeout(() => {
            player.classList.remove('walking', 'walking-up', 'walking-down', 'walking-left', 'walking-right');
        }, 260);
        if (state.phase === 'adventure' && state.y > 35 && state.y < 70 && ((dx < 0 && state.x <= 8) || (dx > 0 && state.x >= 90))) {
            travelThroughDoor(dx < 0 ? 'left' : 'right');
        }
        if (state.phase === 'starter' && state.spirit && state.x > 80 && state.y > 35 && state.y < 70) {
            $('position-label').textContent = 'Front door · interact to enter the house';
        } else if (state.phase === 'adventure' && state.currentRoom === 'living' && state.x > 84 && state.y > 38 && state.y < 68) {
            $('position-label').textContent = 'Front door · outside';
        } else if (state.x < 25 && state.y < 40) {
            $('position-label').textContent = 'Living room · at home';
        } else if (state.x > 65 && state.y < 35) {
            $('position-label').textContent = 'Keepsake shelf · old memories';
        } else {
            $('position-label').textContent = 'Living room · at home';
        }
        updateWorldAction();
        checkWildSpiritContact();
    }


    const roomLinks = {
        living: { left: 'library' },
        library: { left: 'kitchen', right: 'living' },
        kitchen: { left: 'garage', right: 'library' },
        garage: { left: 'basement', right: 'kitchen' },
        basement: { right: 'garage' }
    };
    function updateHouseRoom() {
        const scene = $('scene');
        ['house-living', 'house-library', 'house-kitchen', 'house-garage', 'house-basement'].forEach(className => scene.classList.remove(className));
        scene.classList.add('house-' + state.currentRoom);
        scene.querySelector('.room-label').textContent = state.currentRoom.toUpperCase();
        const leftDoor = scene.querySelector('.side-door');
        const rightDoor = scene.querySelector('.door');
        leftDoor.classList.toggle('hidden', !roomLinks[state.currentRoom].left);
        rightDoor.classList.toggle('hidden', state.currentRoom !== 'living' && !roomLinks[state.currentRoom].right);
        wildSpirits.forEach(wild => {
            wild.element.classList.toggle('hidden', wild.room !== state.currentRoom);
        });
    }
    function travelThroughDoor(side) {
        const destination = roomLinks[state.currentRoom] && roomLinks[state.currentRoom][side];
        if (!destination) {
            showGameMessage(state.currentRoom === 'living' ? 'That door leads outside. The library is through the other door.' : 'This is the end of the hallway.');
            return;
        }
        state.currentRoom = destination;
        state.x = side === 'left' ? 88 : 12;
        state.y = 51;
        updateHouseRoom();
        updateActors();
        $('position-label').textContent = destination[0].toUpperCase() + destination.slice(1) + ' · explore the room';
        showGameMessage('You enter the ' + destination + '.');
        updateWorldAction();
    }

    function updateActors() {
        player.style.left = state.x + '%';
        player.style.top = state.y + '%';
        let companionX = state.x;
        let companionY = state.y;
        if (state.followDirection === 'left') companionX += 13;
        else if (state.followDirection === 'right') companionX -= 13;
        else if (state.followDirection === 'up') companionY += 17;
        else companionY -= 17;
        companion.style.left = Math.max(5, Math.min(95, companionX)) + '%';
        companion.style.top = Math.max(8, Math.min(92, companionY)) + '%';
    }


    function petSpirit() {
        if (!state.spirit) return;
        state.bond = Math.min(100, state.bond + 12);
        if (!$('room-overlay').classList.contains('hidden')) showRoomMood('♥ So happy!', true);
        showGameMessage(state.spirit.name + ' leans into your hand. Your bond grows warmer.');
        updateStats();
        checkEvolution();
    }


    function giveTreat() {
        if (!state.spirit) return;
        state.bond = Math.min(100, state.bond + 8);
        state.hp = Math.min(state.maxHp, state.hp + 7);
        if (!$('room-overlay').classList.contains('hidden')) showRoomMood('Yum! ✨', true);
        showGameMessage('You share a little moonberry treat. ' + state.spirit.name + ' looks brighter.');
        updateStats();
        checkEvolution();
    }


    function updateStats() {
        $('bond-label').textContent = state.bond + ' / 100';
        $('bond-meter').style.width = state.bond + '%';
        $('health-label').textContent = state.hp + ' / ' + state.maxHp;
        $('health-meter').style.width = (state.hp / state.maxHp * 100) + '%';
    }


    function checkEvolution() {
        if (state.bond >= 100 && state.level === 1) {
            state.level = 2;
            $('spirit-type').textContent = state.spirit.type + ' · Lv. 2 · Awakened';
            showGameMessage(state.spirit.name + ' glows with your bond—your companion has awakened!');
        }
    }


        function roamWildSpirits() {
        if (state.phase !== 'adventure' || !state.spirit || state.battle || !$('room-overlay').classList.contains('hidden')) return;

        // Check for a catch before the spirit reacts and flees from the player.
        checkWildSpiritContact();
        if (state.battle) return;

        wildSpirits.forEach(wild => {
            if (wild.room !== state.currentRoom || wild.element.classList.contains('hidden')) return;
            const dx = wild.x - state.x;
            const dy = wild.y - state.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 26 && distance > 0) {
                // Flee gently, leaving enough time for the player to pursue.
                wild.x += (dx / distance) * 0.5;
                wild.y += (dy / distance) * 0.5;
            } else {
                // Wander slowly when the player is farther away.
                wild.roamAngle = (wild.roamAngle || Math.random() * Math.PI * 2) + (Math.random() - 0.5) * 0.12;
                wild.x += Math.cos(wild.roamAngle) * 0.12;
                wild.y += Math.sin(wild.roamAngle) * 0.12;
            }

            wild.x = Math.max(12, Math.min(88, wild.x));
            wild.y = Math.max(18, Math.min(84, wild.y));
            wild.element.style.left = wild.x + '%';
            wild.element.style.top = wild.y + '%';
        });
    }


    function checkWildSpiritContact() {
        if (state.phase !== 'adventure' || !state.spirit || state.battle || Date.now() < state.encounterCooldownUntil || !$('room-overlay').classList.contains('hidden')) return;
                const wild = wildSpirits.find(spirit =>
            spirit.room === state.currentRoom && !spirit.element.classList.contains('hidden') &&
            Math.abs(spirit.x - state.x) < 8 && Math.abs(spirit.y - state.y) < 12
        );

        if (!wild) return;


        // Move the encountered spirit away so returning home won't trigger it again immediately.
        let attempts = 0;
        do {
            wild.x = 12 + Math.random() * 76;
            wild.y = 18 + Math.random() * 66;
            attempts++;
        } while (attempts < 30 && Math.abs(wild.x - state.x) < 12 && Math.abs(wild.y - state.y) < 16);
        wild.element.style.left = wild.x + '%';
        wild.element.style.top = wild.y + '%';
        wild.element.classList.add('encounter');
        window.setTimeout(() => wild.element.classList.remove('encounter'), 1600);
        startBattle(wild);
    }


        function startBattle(wild) {
        if (state.phase !== 'adventure' || !state.spirit || state.battle || Date.now() < state.encounterCooldownUntil || !$('room-overlay').classList.contains('hidden')) return;
        if (!wild) {
            const availableSpirits = wildSpirits.filter(spirit => !spirit.element.classList.contains('hidden'));
            if (!availableSpirits.length) return;
            wild = availableSpirits[Math.floor(Math.random() * availableSpirits.length)];
        }
        state.currentWild = wild;
        const spiritKey = Object.keys(spirits).find(key => spirits[key] === state.spirit) || 'mallow';
        window.clearTimeout(state.battleReturnTimer);
        state.battleReturnTimer = null;
        $('enemy-art').classList.remove('defeated');
        setSpiritExpression($('enemy-art'), '', 0);
        state.battle = true;
        state.battleIntro = true;
        window.clearTimeout(state.battleIntroTimer);

        state.enemyName = wild.name;
        state.enemyEmoji = wild.form;
        state.enemyPower = wild.power;
        state.enemyShot = wild.shot;
        state.enemyPattern = wild.enemyPattern;
        state.enemyAttack = wild.attack;
        state.projectiles.forEach(projectile => projectile.element.remove());
        state.allyProjectiles.forEach(projectile => projectile.element.remove());
        state.projectiles = [];
        state.allyProjectiles = [];
        state.allyBurstLeft = 0;
        state.allyBurstTimer = 0;
                $('enemy-projectile').classList.add('hidden');
        state.enemyX = 27;
        state.enemyBottom = 58;
        state.enemyTargetX = 27;
        state.enemyTargetBottom = 58;
        state.enemyMoveTimer = 1.5;
        state.burstShotsLeft = 0;
        state.burstTimer = 0;
        state.enemyPatternIndex = 0;
        state.enemyPattern = 'split';
        state.keys = {};
        $('enemy-art').style.left = state.enemyX + '%';
        $('enemy-art').style.right = 'auto';
        $('enemy-art').style.bottom = state.enemyBottom + '%';
        state.enemyMaxHp = wild.hp;
        state.enemyHp = state.enemyMaxHp;
        state.dodging = false;
        state.captured = false;
                state.battleX = 18;
        repositionEnemyNearPlayer();
        state.enemyX = state.enemyTargetX;
        state.enemyBottom = state.enemyTargetBottom;
        state.facing = 1;
        state.dashDirection = -1;
        state.abilityReadyAt = 0;
        state.specialReadyAt = Date.now() + 7000;
        $('battle-world').style.left = '0px';
        state.jumpHeight = 0;
        state.jumpVelocity = 0;
        state.crouching = false;
        state.dashTime = 0;
        state.attackPhase = 'idle';
        state.attackTimer = 2.3;
        state.spiritAttackCount = 0;
        $('battle-player').classList.remove('crouching', 'dashing', 'walking', 'jumping', 'commanding');
        $('battle-companion').classList.remove('special-charging');
        if (state.specialChargeTimer) window.clearTimeout(state.specialChargeTimer);
        state.specialChargeTimer = null;
        state.commandUntil = 0;
        $('attack-warning').classList.remove('active');
        $('battle-player').style.left = state.battleX + '%';
        $('battle-player').style.bottom = '34%';
        faceEnemy();
        $('battle-companion').style.left = '7%';
        $('battle-companion').style.bottom = '33%';
                $('battle-overlay').classList.remove('hidden');
        $('mode-badge').textContent = 'IN BATTLE';

        $('battle-title').textContent = 'Meet ' + state.enemyName;
        $('battle-message').textContent = 'A wild ' + state.enemyName + ' emerges from the shadows. It looks you over, then readies an attack!';
        $('enemy-name').textContent = state.enemyName;
        $('vs-player-name').textContent = 'YOU + ' + state.spirit.name.toUpperCase();
        $('vs-enemy-name').textContent = state.enemyName.toUpperCase();
        setSpiritSprite($('vs-player-art'), '', 'person');
        setSpiritSprite($('vs-companion-art'), state.spirit.sprite, state.spirit.form, spiritKey);
        setSpiritSprite($('vs-enemy-art'), wild.sprite, wild.form, wild.key);
        const battle = document.querySelector('.battle');
        battle.classList.add('vs-sequence');
        $('battle-vs-intro').classList.remove('hidden');
        $('battle-vs-intro').classList.remove('active');
        void $('battle-vs-intro').offsetWidth;
        $('battle-vs-intro').classList.add('active');
        setSpiritSprite($('enemy-art'), wild.sprite, state.enemyEmoji, wild.key);
        $('capture-button').disabled = false;
        $('battle-actions').classList.remove('hidden');
                $('battle-end-actions').classList.add('hidden');
        updateBattleMeters();
        renderBattleActors();
        updateSpecialButton();
        if (state.battleLoop) clearInterval(state.battleLoop);
        state.battleIntroTimer = window.setTimeout(() => {
            state.battleIntro = false;
            $('battle-vs-intro').classList.add('hidden');
            document.querySelector('.battle').classList.remove('vs-sequence');
            if (state.battle) state.battleLoop = setInterval(updateBattle, 50);
        }, 1900);
    }


    function faceEnemy() {
        if (!state.battle) return;
        state.facing = state.enemyX >= state.battleX ? 1 : -1;
        // The CSS-drawn trainer faces left by default, so mirror it to face right.
        $('battle-player').style.transform = state.facing > 0 ? 'scaleX(-1)' : 'none';
    }

    function moveBattlePlayer(direction) {
        if (!state.battle || state.enemyHp <= 0) return;
        state.battleX = Math.max(3, Math.min(98, state.battleX + direction * 0.8));
        faceEnemy();
    }

    function repositionEnemyNearPlayer() {
        const offset = state.battleX < 82 ? 9 : -9;
        state.enemyTargetX = Math.max(5, Math.min(95, state.battleX + offset + (Math.random() - 0.5) * 3));
        state.enemyTargetBottom = state.enemyBottom < 50 ? 57 : 43;
        state.enemyMoveTimer = 1.1;
    }


        function renderBattleActors() {
        const field = $('battle-field');
        const world = $('battle-world');
        const fieldWidth = field.clientWidth;
        const worldWidth = fieldWidth * 3;
        const playerWorldX = state.battleX / 100 * worldWidth;
        const cameraOffset = Math.max(0, Math.min(worldWidth - fieldWidth, playerWorldX - fieldWidth * .38));
        world.style.left = -cameraOffset + 'px';
        $('battle-player').style.left = state.battleX + '%';
        $('battle-player').style.bottom = 'calc(34% + ' + state.jumpHeight + 'px)';
        // Battle-world is three times the viewport width, so a 3% offset is about 9% on screen.
        $('battle-companion').style.left = Math.max(2, state.battleX - 3) + '%';
        $('battle-companion').style.bottom = 'calc(33% + ' + Math.round(state.jumpHeight * .65) + 'px)';
        $('enemy-art').style.left = state.enemyX + '%';
        $('enemy-art').style.bottom = state.enemyBottom + '%';
        const enemyScreenX = state.enemyX / 100 * worldWidth - cameraOffset;
        const marker = $('enemy-direction');
        const enemyOffscreen = enemyScreenX < 0 || enemyScreenX > fieldWidth;
        marker.classList.toggle('visible', enemyOffscreen);
        marker.classList.toggle('left', enemyScreenX < 0);
        marker.classList.toggle('right', enemyScreenX > fieldWidth);
        marker.textContent = enemyScreenX < 0 ? '◀' : '▶';
        marker.title = state.enemyName + ' is off-screen';
    }


    function setCrouch(active) {
        if (!state.battle) return;
        state.crouching = active;
        $('battle-player').classList.toggle('crouching', active);
    }


    function dash() {
        if (!state.battle || state.enemyHp <= 0 || state.dashTime > 0) return;
        faceEnemy();
        state.dashDirection = -state.facing;
        state.dashTime = .48;
        $('battle-player').classList.add('dashing');
    }


    function showSpiritAttack(mode) {
        const field = $('battle-field');
        const companionElement = $('battle-companion');
        const companionRect = companionElement.getBoundingClientRect();
        const enemyRect = $('enemy-art').getBoundingClientRect();
        const fieldRect = field.getBoundingClientRect();
        const startX = companionRect.left + companionRect.width / 2 - fieldRect.left;
        const startY = companionRect.top + companionRect.height / 2 - fieldRect.top;
        const targetX = enemyRect.left + enemyRect.width / 2 - fieldRect.left;
        const targetY = enemyRect.top + enemyRect.height / 2 - fieldRect.top;


        if (mode === 'tackle') {
            companionElement.classList.add('tackling');
            companionElement.style.transform = 'translateX(' + (targetX - startX - companionRect.width) + 'px) scale(1.15)';
            window.setTimeout(() => {
                companionElement.style.transform = '';
                window.setTimeout(() => companionElement.classList.remove('tackling'), 180);
            }, 180);
        } else {
                        const spiritKey = Object.keys(spirits).find(key => spirits[key] === state.spirit);
            const attackStyle = {
                mallow: { className: 'kindling', color: '#bda3ff' },
                cinder: { className: 'ember', color: '#ff9a68' },
                ripple: { className: 'tide', color: '#7ee9ff' }
            }[spiritKey] || { className: 'kindling', color: '#bda3ff' };

            const projectile = document.createElement('div');
                        projectile.className = 'ghost-projectile ' + (mode === 'special' ? 'special ' : 'bullet ') + attackStyle.className;
            projectile.textContent = '';
            projectile.setAttribute('aria-hidden', 'true');
                        projectile.style.left = startX + 'px';
            projectile.style.top = startY + 'px';
            projectile.style.setProperty('--shot-color', attackStyle.color);
            projectile.style.setProperty('--travel-x', (targetX - startX) + 'px');

            projectile.style.setProperty('--travel-y', (targetY - startY) + 'px');
            field.appendChild(projectile);


            window.setTimeout(() => {
                projectile.remove();
                const impact = document.createElement('div');
                impact.className = 'ghost-impact';
                impact.textContent = '✨';
                impact.setAttribute('aria-hidden', 'true');
                impact.style.left = targetX + 'px';
                impact.style.top = targetY + 'px';
                field.appendChild(impact);
                window.setTimeout(() => impact.remove(), 400);
            }, 450);
        }
    }


    function spiritAttack() {
        if (!state.battle || state.battleIntro || state.enemyHp <= 0 || Date.now() < state.abilityReadyAt || state.allyBurstLeft > 0) return;
        state.abilityReadyAt = Date.now() + 1250;
        state.commandUntil = Date.now() + 700;
        setSpiritExpression($('battle-companion'), 'angry', 900);
        state.allyBurstLeft = state.spirit.shots;
        state.allyBurstTimer = 0;
        state.allyShotDamage = Math.ceil((5 + Math.floor(state.spirit.power * 0.75) + Math.floor(Math.random() * 2)) / state.spirit.shots);
        state.spiritAttackCount++;
        $('battle-message').textContent = state.spirit.name + ' uses ' + state.spirit.move + '!';
    }

    function launchSpiritShot() {
        setSpiritExpression($('battle-companion'), 'eyes-closed', 300);
        const world = $('battle-world');
        const element = document.createElement('div');
        element.className = 'ghost-projectile bullet ' + state.spirit.shot + ' shot-' + (Object.keys(spirits).find(key => spirits[key] === state.spirit) || 'mallow');
        element.style.setProperty('--shot-color', state.spirit.color);
        element.setAttribute('aria-hidden', 'true');
        const fieldHeight = $('battle-field').getBoundingClientRect().height;
        const companionHeight = $('battle-companion').getBoundingClientRect().height;
        const startX = Math.max(2, state.battleX - 7);
        const startY = 33 + companionHeight / (2 * fieldHeight) * 100 + state.jumpHeight / fieldHeight * 100;
        const dx = state.enemyX - startX;
        const dy = state.enemyBottom + 8 - startY;
        const distance = Math.hypot(dx, dy) || 1;
        const spread = state.spirit.spread || 0;
        const shotIndex = state.spirit.shots - state.allyBurstLeft;
        const angle = (shotIndex - (state.spirit.shots - 1) / 2) * spread;
        const baseSpeed = state.spirit.speed || .8;
        const vx = (dx / distance * Math.cos(angle) - dy / distance * Math.sin(angle)) * baseSpeed;
        const vy = (dx / distance * Math.sin(angle) + dy / distance * Math.cos(angle)) * baseSpeed;
        element.style.left = startX + '%';
        element.style.bottom = startY + '%';
        world.appendChild(element);
        state.allyProjectiles.push({
            x: startX, y: startY,
            vx, vy,
            damage: state.allyShotDamage, element
        });

        if (Math.random() < 0.35) repositionEnemyNearPlayer();
    }


    function specialAttack() {
        if (!state.battle || state.battleIntro || state.enemyHp <= 0 || Date.now() < state.specialReadyAt || state.specialChargeTimer) return;
        state.specialReadyAt = Date.now() + 9000;
        state.commandUntil = Date.now() + 1000;
        const companionElement = $('battle-companion');
        companionElement.classList.add('special-charging');
        setSpiritExpression(companionElement, 'angry', 1200);
        $('battle-message').textContent = state.spirit.name + ' prepares ' + state.spirit.special + '!';
        updateSpecialButton();
        state.specialChargeTimer = window.setTimeout(() => {
            state.specialChargeTimer = null;
            companionElement.classList.remove('special-charging');
            if (state.battle && state.enemyHp > 0) launchSpecialShot();
        }, 1050);
    }

    function launchSpecialShot() {
        const world = $('battle-world');
        const element = document.createElement('div');
        const spiritKey = Object.keys(spirits).find(key => spirits[key] === state.spirit) || 'mallow';
        element.className = 'ghost-projectile special-orb ' + state.spirit.shot + ' shot-' + spiritKey;
        element.setAttribute('aria-hidden', 'true');
        element.style.setProperty('--shot-color', state.spirit.color);

        const field = $('battle-field');
        const fieldHeight = field.getBoundingClientRect().height;
        const companionHeight = $('battle-companion').getBoundingClientRect().height;
        const startX = Math.max(2, state.battleX - 7);
        const startY = 33 + companionHeight / (2 * fieldHeight) * 100 + state.jumpHeight / fieldHeight * 100;
        const dx = state.enemyX - startX;
        const dy = state.enemyBottom + 8 - startY;
        const distance = Math.hypot(dx, dy) || 1;
        element.style.left = startX + '%';
        element.style.bottom = startY + '%';
        world.appendChild(element);
        state.allyProjectiles.push({
            x: startX, y: startY,
            vx: dx / distance * .65, vy: dy / distance * .65,
            damage: state.spirit.power * 2 + 8, special: true, element
        });

        $('battle-message').textContent = state.spirit.name + ' launches a huge homing spirit orb!';
    }


    function updateSpecialButton() {
        const button = $('special-button');
        const remaining = Math.max(0, state.specialReadyAt - Date.now());
        button.disabled = !state.battle || remaining > 0;
        button.textContent = remaining > 0
            ? 'Special charging (' + Math.ceil(remaining / 1000) + 's)'
            : 'Special attack (E)';
    }


    function getEnemyShotTarget() {
        const field = $('battle-field');
        const fieldHeight = field.getBoundingClientRect().height;
        const playerHeight = $('battle-player').getBoundingClientRect().height;
        return {
            x: state.battleX + 23 / (field.clientWidth * 3) * 100,
            y: 34 + playerHeight / (2 * fieldHeight) * 100 + state.jumpHeight / fieldHeight * 100
        };
    }

    function spawnEnemyProjectile(startX, startY, targetX, targetY, damage, angle = 0, style = '', splits = false, queue = false) {
        const element = document.createElement('div');
        element.className = 'enemy-projectile ' + style;
        element.textContent = '';
        element.setAttribute('aria-hidden', 'true');
        $('battle-world').appendChild(element);

        const dx = targetX - startX;
        const dy = targetY - startY;
        const distance = Math.hypot(dx, dy) || 1;
        const baseX = dx / distance;
        const baseY = dy / distance;
        const speed = 1.7;
        (queue ? state.pendingEnemyShots : state.projectiles).push({
            x: startX,
            y: startY,
            vx: (baseX * Math.cos(angle) - baseY * Math.sin(angle)) * speed,
            vy: (baseX * Math.sin(angle) + baseY * Math.cos(angle)) * speed,
            damage,
            canHitPlayer: true,
            splitAt: splits ? Date.now() + 550 : 0,
            element
        });
    }

    function updateBattle() {
        if (!state.battle || state.enemyHp <= 0) return;
        if (state.keys.a || state.keys.arrowleft) moveBattlePlayer(-1);
        if (state.keys.d || state.keys.arrowright) moveBattlePlayer(1);
        setCrouch(Boolean(state.keys.s || state.keys.arrowdown));
        const playerElement = $('battle-player');
        const moving = Boolean(state.keys.a || state.keys.d || state.keys.arrowleft || state.keys.arrowright);
        playerElement.classList.toggle('walking', moving && state.dashTime <= 0 && !state.crouching && state.jumpHeight === 0);
        playerElement.classList.toggle('jumping', state.jumpHeight > 0 || state.jumpVelocity > 0);
        playerElement.classList.toggle('commanding', Date.now() < state.commandUntil && !state.crouching && state.jumpHeight === 0 && state.dashTime <= 0);

        if (state.jumpHeight > 0 || state.jumpVelocity > 0) {
            state.jumpHeight = Math.max(0, state.jumpHeight + state.jumpVelocity);
            state.jumpVelocity -= .65;
            if (state.jumpHeight === 0) state.jumpVelocity = 0;
        }
        if (state.dashTime > 0) {
            state.battleX = Math.max(3, Math.min(98, state.battleX + state.dashDirection * 1.2));
            state.dashTime = Math.max(0, state.dashTime - .05);
            if (state.dashTime === 0) $('battle-player').classList.remove('dashing');
        }

        if (state.allyBurstLeft > 0) {
            state.allyBurstTimer -= .05;
            if (state.allyBurstTimer <= 0) {
                launchSpiritShot();
                state.allyBurstLeft--;
                state.allyBurstTimer = .22;
            }
        }

        state.enemyMoveTimer -= .05;
        if (state.enemyMoveTimer <= 0) repositionEnemyNearPlayer();
        state.enemyX += (state.enemyTargetX - state.enemyX) * .06;
        state.enemyBottom += (state.enemyTargetBottom - state.enemyBottom) * .06;
        faceEnemy();
        renderBattleActors();


        state.attackTimer -= .05;
        if (state.attackPhase === 'idle' && state.attackTimer <= 0) {
            state.attackPhase = 'telegraph';
            state.attackTimer = .75;
            state.enemyPattern = ['split', 'triple', 'burst'][state.enemyPatternIndex % 3];
            state.enemyPatternIndex++;
            setSpiritExpression($('enemy-art'), 'angry', 1100);
            const warning = $('attack-warning');
                        warning.style.left = Math.max(0, Math.min(86, state.battleX - 7)) + '%';
            warning.style.right = 'auto';
            warning.style.width = '14%';
            warning.classList.add('active');
            const patternMessage = state.enemyPattern === 'split'
                ? 'a splitting shot'
                : state.enemyPattern === 'triple'
                    ? 'three simultaneous shots'
                    : 'a three-shot burst';
            $('battle-message').textContent = state.enemyName + ' charges ' + patternMessage + '—move, jump, crouch, or dash!';
        } else if (state.attackPhase === 'telegraph' && state.attackTimer <= 0) {
            $('attack-warning').classList.remove('active');
            state.attackPhase = 'projectile';
            state.burstShotsLeft = state.enemyPattern === 'burst' ? 3 : 1;
            state.burstTimer = 0;
            $('battle-message').textContent = state.enemyName + ' fires ' + (state.enemyPattern === 'split' ? 'a shot that will split!' : state.enemyPattern === 'triple' ? 'three shots at once!' : 'a burst of ' + state.enemyAttack + 's!');
        } else if (state.attackPhase === 'projectile') {
            state.burstTimer -= .05;
            if (state.burstShotsLeft > 0 && state.burstTimer <= 0) {
                const target = getEnemyShotTarget();
                const startX = state.enemyX + 2;
                const startY = state.enemyBottom + 8;
                const damage = Math.max(2, Math.round(state.enemyPower * .5));
                setSpiritExpression($('enemy-art'), 'eyes-closed', 300);

                const enemyPatterns = {
                    split: { angles: [0], style: 'split-shot', splits: true }, triple: { angles: [-.3, 0, .3], style: 'triple-shot' }, burst: { angles: [0, 0, 0], style: 'burst-shot' },
                    slam: { angles: [-.18, .18], style: 'stone-shot' }, fan: { angles: [-.42, -.14, .14, .42], style: 'paper-shot' }, needle: { angles: [-.08, 0, .08], style: 'needle-shot' },
                    thorn: { angles: [-.24, .24], style: 'thorn-shot' }, ricochet: { angles: [-.34, .34], style: 'coin-shot' }, puff: { angles: [-.5, 0, .5], style: 'puff-shot' },
                    steam: { angles: [0], style: 'steam-shot' }, syrup: { angles: [-.12, 0, .12], style: 'syrup-shot' }, ring: { angles: [-.26, 0, .26], style: 'ring-shot' },
                    zigzag: { angles: [-.38, -.12, .12, .38], style: 'static-shot' }, smoke: { angles: [-.48, -.24, .24, .48], style: 'smoke-shot' },
                    rattle: { angles: [-.2, 0, .2], style: 'bone-shot' }, flare: { angles: [-.1, .1], style: 'flare-shot' }, echo: { angles: [-.32, -.1, .1, .32], style: 'echo-shot' }, sweep: { angles: [-.55, -.28, 0, .28, .55], style: 'dust-shot' }
                };
                const pattern = enemyPatterns[state.enemyPattern] || enemyPatterns.split;
                pattern.angles.forEach(angle => spawnEnemyProjectile(startX, startY, target.x, target.y, damage, angle, pattern.style, pattern.splits));
                state.burstShotsLeft = 0;
                /* Each spirit's named attack uses its own projectile formation and visual. */
                if (false) {
                    state.burstShotsLeft--;
                }
                state.burstTimer = .28;
            }
            if (state.burstShotsLeft === 0 && state.burstTimer <= 0) {
                state.attackPhase = 'recover';
                state.attackTimer = 1.25;
            }
        } else if (state.attackPhase === 'recover' && state.attackTimer <= 0) {
            state.attackPhase = 'idle';
            state.attackTimer = 1.2;
        }


        state.allyProjectiles = state.allyProjectiles.filter(projectile => {
            if (projectile.special) {
                const dx = state.enemyX - projectile.x;
                const dy = state.enemyBottom + 8 - projectile.y;
                const distance = Math.hypot(dx, dy) || 1;
                projectile.vx = dx / distance * .65;
                projectile.vy = dy / distance * .65;
            }
            projectile.x += projectile.vx;
            projectile.y += projectile.vy;
            projectile.element.style.left = projectile.x + '%';
            projectile.element.style.bottom = projectile.y + '%';
            if (projectile.x < 0 || projectile.x > 300 || projectile.y < 0 || projectile.y > 100) {
                projectile.element.remove();
                return false;
            }
            const hitRadiusX = projectile.special ? 8.5 : 2.2;
            const hitRadiusY = projectile.special ? 12 : 5;
            const hitEnemy = Math.abs(projectile.x - state.enemyX) < hitRadiusX && Math.abs(projectile.y - (state.enemyBottom + 8)) < hitRadiusY;
            if (hitEnemy) {
                projectile.element.remove();
                setSpiritExpression($('enemy-art'), 'hurt', 650);
                state.enemyHp = Math.max(0, state.enemyHp - projectile.damage);
                updateBattleMeters();
                if (projectile.special) $('battle-message').textContent = 'The charged spirit orb hits for ' + projectile.damage + ' damage!';
                if (state.enemyHp === 0) winBattle(projectile.special
                    ? 'The charged spirit orb defeats the ' + state.enemyName + '!'
                    : 'Your companion\'s spirit volley defeats the ' + state.enemyName + '!');
                return false;
            }
            return true;
        });

                state.projectiles = state.projectiles.filter(projectile => {
            if (projectile.splitAt && Date.now() >= projectile.splitAt) {
                projectile.element.remove();
                const target = getEnemyShotTarget();
                [-.38, 0, .38].forEach(angle => spawnEnemyProjectile(
                    projectile.x, projectile.y, target.x, target.y,
                    Math.max(1, projectile.damage - 1), angle, 'split-child', false, true
                ));
                return false;
            }
            projectile.x += projectile.vx;
            projectile.y += projectile.vy;
            projectile.element.style.left = projectile.x + '%';
            projectile.element.style.bottom = projectile.y + '%';
            if (projectile.x < -5 || projectile.x > 105 || projectile.y < -10 || projectile.y > 110) {
                projectile.element.remove();
                return false;
            }
            const field = $('battle-field');
            const fieldHeight = field.getBoundingClientRect().height;
            const playerHeight = $('battle-player').getBoundingClientRect().height;
            const playerCenterX = state.battleX + 23 / (field.clientWidth * 3) * 100;
            const playerCenterY = 34 + playerHeight / (2 * fieldHeight) * 100 + state.jumpHeight / fieldHeight * 100;
            const nearPlayer = Math.abs(projectile.x - playerCenterX) < 1.5 && Math.abs(projectile.y - playerCenterY) < 2.5;
            if (!nearPlayer) projectile.canHitPlayer = true;
            if (nearPlayer && projectile.canHitPlayer) {
                setSpiritExpression($('battle-companion'), 'worried', 1200);
                state.hp = Math.max(0, state.hp - projectile.damage);
                    projectile.element.remove();
                    $('battle-message').textContent = 'A ' + state.enemyName + ' projectile hits for ' + projectile.damage + ' damage!';
                    updateStats();
                    if (state.hp === 0) {
                        state.hp = 10;
                        $('battle-message').textContent = 'Your companion helps you recover and drives the spirit away.';
                        updateStats();
                        finishBattleAfterDelay();
                    }
                    return false;
            }
            return true;
        });
        state.projectiles.push(...state.pendingEnemyShots);
        state.pendingEnemyShots.length = 0;
        updateBattleMeters();
        updateSpecialButton();
    }


    function attemptCapture() {
        if (!state.battle || state.battleIntro || state.enemyHp <= 0) return;
        const healthRatio = state.enemyHp / state.enemyMaxHp;
        const chance = healthRatio <= 0.25 ? 0.8 : healthRatio <= 0.5 ? 0.55 : 0.2;
        if (Math.random() < chance) {
            state.captured = true;
            state.enemyHp = 0;
            updateBattleMeters();
            winBattle('The ' + state.enemyName + ' accepts your invitation and joins your collection!');
        } else {
            $('battle-message').textContent = 'The ' + state.enemyName + ' resists the invitation. Its weakened state will make another try more likely to work.';
        }
    }


        function winBattle(message) {
        state.battle = false;
        state.encounterCooldownUntil = Date.now() + 3500;
        if (state.battleLoop) clearInterval(state.battleLoop);
        if (state.specialChargeTimer) window.clearTimeout(state.specialChargeTimer);
        $('enemy-art').classList.add('defeated');
        setSpiritExpression($('enemy-art'), 'sad', 0);
        state.specialChargeTimer = null;
        $('battle-companion').classList.remove('special-charging');
        const defeatedWild = state.currentWild;
        if (state.captured && defeatedWild && !state.collectedSpirits.includes(defeatedWild.key)) {
            state.collectedSpirits.push(defeatedWild.key);
        }
        state.currentWild = null;
        if (defeatedWild) {
            defeatedWild.element.classList.add('hidden');
            if (!state.captured) {
                window.clearTimeout(defeatedWild.respawnTimer);
                defeatedWild.respawnTimer = window.setTimeout(() => {
                    defeatedWild.x = 12 + Math.random() * 76;
                    defeatedWild.y = 18 + Math.random() * 66;
                    defeatedWild.element.style.left = defeatedWild.x + '%';
                    defeatedWild.element.style.top = defeatedWild.y + '%';
                    defeatedWild.element.classList.remove('hidden');
                    defeatedWild.respawnTimer = null;
                }, 10000);
            }
        }

        state.projectiles.forEach(projectile => projectile.element.remove());
        state.allyProjectiles.forEach(projectile => projectile.element.remove());
        state.projectiles = [];
        state.allyProjectiles = [];
        state.allyBurstLeft = 0;
        $('enemy-projectile').classList.add('hidden');
        $('attack-warning').classList.remove('active');
        state.bond = Math.min(100, state.bond + 10);
        $('battle-message').textContent = message + ' Your bond grows from the adventure.';
        $('battle-actions').classList.add('hidden');
        $('battle-end-actions').classList.remove('hidden');
        updateStats();
        checkEvolution();
        
        $('dex-count').textContent = state.collectedSpirits.length + ' / 20 spirits';
        window.clearTimeout(state.battleReturnTimer);
        state.battleReturnTimer = window.setTimeout(() => {
            state.battleReturnTimer = null;
            finishBattle();
        }, 2000);
    }


    function finishBattleAfterDelay() {
        state.battle = false;
        state.battleIntro = false;
        window.clearTimeout(state.battleIntroTimer);
        $('battle-vs-intro').classList.add('hidden');
        document.querySelector('.battle').classList.remove('vs-sequence');
        if (state.battleLoop) clearInterval(state.battleLoop);
        if (state.specialChargeTimer) window.clearTimeout(state.specialChargeTimer);
        state.specialChargeTimer = null;
        $('battle-companion').classList.remove('special-charging');
        state.projectiles.forEach(projectile => projectile.element.remove());
        state.allyProjectiles.forEach(projectile => projectile.element.remove());
        state.projectiles = [];
        state.allyProjectiles = [];
        state.allyBurstLeft = 0;
        $('enemy-projectile').classList.add('hidden');
        $('attack-warning').classList.remove('active');
        $('battle-actions').classList.add('hidden');
        $('battle-end-actions').classList.remove('hidden');
        updateBattleMeters();
    }


    function finishBattle() {
        state.battle = false;
        window.clearTimeout(state.battleReturnTimer);
        state.battleReturnTimer = null;
        state.battleIntro = false;
        window.clearTimeout(state.battleIntroTimer);
        $('battle-vs-intro').classList.add('hidden');
        document.querySelector('.battle').classList.remove('vs-sequence');
        if (state.battleLoop) clearInterval(state.battleLoop);
        if (state.specialChargeTimer) window.clearTimeout(state.specialChargeTimer);
        state.specialChargeTimer = null;
        $('battle-companion').classList.remove('special-charging');
        state.projectiles.forEach(projectile => projectile.element.remove());
        state.allyProjectiles.forEach(projectile => projectile.element.remove());
        state.projectiles = [];
        state.allyProjectiles = [];
        state.allyBurstLeft = 0;
        $('enemy-projectile').classList.add('hidden');
        $('attack-warning').classList.remove('active');
        $('battle-overlay').classList.add('hidden');
        $('mode-badge').textContent = 'SAFE PLACE';
        updateStats();
    }


    function updateBattleMeters() {
        $('ally-battle-hp').style.width = (state.hp / state.maxHp * 100) + '%';
        $('enemy-battle-hp').style.width = (state.enemyHp / state.enemyMaxHp * 100) + '%';
    }



        function showRoomMood(message, happy) {
        const mood = $('room-mood');
        const pet = $('room-companion');
        mood.textContent = message;
        mood.classList.remove('hidden');
        pet.classList.toggle('happy', Boolean(happy));
        window.clearTimeout(roomMoodTimer);
        roomMoodTimer = window.setTimeout(() => {
            mood.classList.add('hidden');
            pet.classList.remove('happy');
        }, 2200);
    }

    function showGameMessage(message) {
        const toast = $('room-overlay').classList.contains('hidden') ? $('game-toast') : $('room-toast');
        toast.textContent = message;
        toast.classList.remove('hidden');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.add('hidden'), 3500);
    }

});
