enum RadioMessage {
    message1 = 49434,
    A = 18289,
    B = 9031,
    AB = 42556
}
input.onPinPressed(TouchPin.P0, function () {
    serial.writeLine("P0")
    Money += Clickgame
    Clickgame = 0
    music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
})
radio.onReceivedNumber(function (receivedNumber) {
    if (upgrade >= 1) {
        basic.showString("You got")
        if (receivedNumber >= 1) {
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
            basic.showString("" + (receivedNumber))
            basic.showLeds(`
                . # # # .
                # . # . .
                . # # # .
                . . # . #
                . # # # .
                `)
            Money += receivedNumber
            radio.sendValue("Clearmoney", 0)
            basic.clearScreen()
        } else {
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Wawawawaa), music.PlaybackMode.InBackground)
            basic.showString("0")
            basic.showLeds(`
                . # # # .
                # . # . .
                . # # # .
                . . # . #
                . # # # .
                `)
            basic.clearScreen()
        }
    } else {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . # . .
            `)
        music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.InBackground)
        basic.showString("" + (receivedNumber))
    }
})
datalogger.onLogFull(function () {
    basic.showString("Data log is full!")
    datalogger.deleteLog()
})
radio.onReceivedMessage(RadioMessage.A, function () {
    serial.writeLine("a")
    Appselection1 += 1
    if (Appselection1 == 15) {
        Appselection1 = 14
    }
    if (shakestart == 1) {
        if (Appselection1 == 1) {
            basic.showLeds(`
                . . . . .
                . . . # #
                . . # . .
                . . # . #
                . . . . #
                `)
        }
        if (Appselection1 == 2) {
            basic.showLeds(`
                # . # . #
                . # # # .
                # # # # #
                . # # # .
                # . # . #
                `)
        }
        if (Appselection1 == 3) {
            basic.showLeds(`
                . # # # .
                # # . . .
                # . # . .
                # . . # .
                . . . . #
                `)
        }
        if (Appselection1 == 4) {
            basic.showLeds(`
                . . . # .
                . . # . .
                . # . . .
                . # . . .
                # # # . .
                `)
        }
        if (Appselection1 == 5) {
            basic.showLeds(`
                . . . # .
                . # . . #
                # # . . #
                . # . . #
                . . . # .
                `)
        }
        if (Appselection1 == 6) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # # . # #
                . # # # .
                . . # . .
                `)
        }
        if (Appselection1 == 7) {
            basic.showLeds(`
                # # . . #
                # # . # #
                . . . . #
                . . . # .
                # # # . .
                `)
        }
        if (Appselection1 == 8) {
            basic.showLeds(`
                . # # # .
                # . # . .
                . # # # .
                . . # . #
                . # # # .
                `)
        }
        if (Appselection1 == 9) {
            basic.showIcon(IconNames.QuarterNote)
        }
        if (Appselection1 == 10) {
            basic.showIcon(IconNames.No)
        }
        if (Appselection1 == 11) {
            basic.showIcon(IconNames.Yes)
        }
        if (Appselection1 == 12) {
            basic.showLeds(`
                . . . # .
                . # # # #
                # . . # .
                # . . . .
                . # # # .
                `)
        }
        if (Appselection1 == 13) {
            basic.showLeds(`
                . # . # .
                # # # # #
                . # . # .
                # # # # #
                . # . # .
                `)
        }
        if (Appselection1 == 14) {
            basic.showLeds(`
                . . # # #
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                `)
        }
    }
})
input.onButtonPressed(Button.A, function () {
    serial.writeLine("a")
    Appselection1 += 1
    if (Appselection1 == 15) {
        Appselection1 = 14
    }
    if (shakestart == 1) {
        if (Appselection1 == 1) {
            basic.showLeds(`
                . . . . .
                . . . # #
                . . # . .
                . . # . #
                . . . . #
                `)
        }
        if (Appselection1 == 2) {
            basic.showLeds(`
                # . # . #
                . # # # .
                # # # # #
                . # # # .
                # . # . #
                `)
        }
        if (Appselection1 == 3) {
            basic.showLeds(`
                . # # # .
                # # . . .
                # . # . .
                # . . # .
                . . . . #
                `)
        }
        if (Appselection1 == 4) {
            basic.showLeds(`
                . . . # .
                . . # . .
                . # . . .
                . # . . .
                # # # . .
                `)
        }
        if (Appselection1 == 5) {
            basic.showLeds(`
                . . . # .
                . # . . #
                # # . . #
                . # . . #
                . . . # .
                `)
        }
        if (Appselection1 == 6) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # # . # #
                . # # # .
                . . # . .
                `)
        }
        if (Appselection1 == 7) {
            basic.showLeds(`
                # # . . #
                # # . # #
                . . . . #
                . . . # .
                # # # . .
                `)
        }
        if (Appselection1 == 8) {
            basic.showLeds(`
                . # # # .
                # . # . .
                . # # # .
                . . # . #
                . # # # .
                `)
        }
        if (Appselection1 == 9) {
            basic.showIcon(IconNames.QuarterNote)
        }
        if (Appselection1 == 10) {
            basic.showIcon(IconNames.No)
        }
        if (Appselection1 == 11) {
            basic.showIcon(IconNames.Yes)
        }
        if (Appselection1 == 12) {
            basic.showLeds(`
                . . . # .
                . # # # #
                # . . # .
                # . . . .
                . # # # .
                `)
        }
        if (Appselection1 == 13) {
            basic.showLeds(`
                . # . # .
                # # # # #
                . # . # .
                # # # # #
                . # . # .
                `)
        }
        if (Appselection1 == 14) {
            basic.showLeds(`
                . . # # #
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                `)
        }
    }
})
input.onGesture(Gesture.LogoUp, function () {
    display.rotateTo(display.Direction.Normal)
})
radio.onReceivedMessage(RadioMessage.AB, function () {
    if (appunlock == 1) {
        if (Appselection1 == 0) {
            basic.showIcon(IconNames.No)
            music.play(music.createSoundExpression(WaveShape.Square, 4162, 1455, 255, 0, 476, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
            basic.clearScreen()
        }
        if (Appselection1 == 1) {
            music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.InBackground)
            basic.showLeds(`
                . . . . .
                . . . # #
                . . # . .
                . . # . #
                . . . . #
                `)
            basic.showLeds(`
                . . # # #
                . # . . .
                . # . . .
                . # . . #
                . . . . #
                `)
            basic.showLeds(`
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                . . . . #
                `)
            basic.showLeds(`
                . . # # #
                . # . . .
                . # . . .
                . # . . #
                . . . . #
                `)
            basic.showLeds(`
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                . . . . #
                `)
            basic.showNumber(3)
            basic.showNumber(2)
            basic.showNumber(1)
            basic.clearScreen()
            radio.sendString("Connected")
        }
        if (Appselection1 == 2) {
            basic.showString("light")
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                `)
        }
        if (Appselection1 == 3) {
            basic.showString("Gem miner")
            activateautoclick = 0
            upgrade = 1
            autoclickerupgrade = 4000
            basic.showNumber(Clickgame)
        }
        if (Appselection1 == 4) {
            basic.showString("Golf, dont throw!")
            basic.showNumber(3)
            basic.showNumber(2)
            basic.showNumber(1)
            basic.showString("GO!")
            basic.pause(100)
            basic.showString("" + (input.acceleration(Dimension.X)))
        }
        if (Appselection1 == 5) {
            record.setSampleRate(1000, record.AudioSampleRateScope.Recording)
            record.setSampleRate(2000, record.AudioSampleRateScope.Playback)
            basic.showLeds(`
                . . . # .
                . # . . #
                # # . . #
                . # . . #
                . . . # .
                `)
            record.setMicGain(record.AudioLevels.Low)
            record.startRecording(record.BlockingState.Blocking)
        }
        if (Appselection1 == 6) {
            basic.showString("Temp")
            basic.showNumber(input.temperature())
            serial.writeLine("" + (input.temperature()))
            basic.showLeds(`
                . . # . .
                . # . # .
                . . # . .
                . . . . .
                . . . . .
                `)
            basic.showString("C")
            basic.clearScreen()
        }
        if (Appselection1 == 7) {
            basic.showString("Tilt game")
            input.calibrateCompass()
        }
        if (Appselection1 == 8) {
            basic.showString("send money")
            radio.sendNumber(Money)
        }
        if (Appselection1 == 9) {
            basic.showIcon(IconNames.EighthNote)
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
        }
        if (Appselection1 == 10) {
            basic.showIcon(IconNames.EighthNote)
            basic.showIcon(IconNames.No)
            music.setBuiltInSpeakerEnabled(false)
        }
        if (Appselection1 == 11) {
            basic.showIcon(IconNames.EighthNote)
            basic.showIcon(IconNames.Yes)
            music.setBuiltInSpeakerEnabled(true)
            music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
        }
        if (Appselection1 == 12) {
            basic.showString("Restart")
            control.reset()
        }
        if (Appselection1 == 13) {
            basic.showString("" + (control.deviceSerialNumber()))
            basic.showString(control.deviceName())
            serial.redirectToUSB()
        }
        if (Appselection1 == 14) {
            Radio_frequency_channel += 1
            radio.setGroup(Radio_frequency_channel)
            basic.showNumber(Radio_frequency_channel)
            if (Radio_frequency_channel == 9) {
                Radio_frequency_channel = 0
            }
        }
    }
})
input.onPinPressed(TouchPin.P2, function () {
    serial.writeLine("P2")
    if (Money >= 120) {
        Money += -120
        upgrade += 40
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    } else {
        music.play(music.createSoundExpression(WaveShape.Noise, 2476, 1, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.UntilDone)
    }
})
input.onGesture(Gesture.ScreenDown, function () {
    serial.writeLine("screen down, playing...")
    record.playAudio(record.BlockingState.Nonblocking)
})
buttonClicks.onButtonHeld(buttonClicks.AorB.B, function () {
    basic.showString("" + (Money))
    basic.showLeds(`
        . # # # .
        # . # . .
        . # # # .
        . . # . #
        . # # # .
        `)
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    if (appunlock == 1) {
        if (Appselection1 == 0) {
            basic.showIcon(IconNames.No)
            music.play(music.createSoundExpression(WaveShape.Square, 4162, 1455, 255, 0, 476, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
            basic.clearScreen()
        }
        if (Appselection1 == 1) {
            music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.InBackground)
            basic.showLeds(`
                . . . . .
                . . . # #
                . . # . .
                . . # . #
                . . . . #
                `)
            basic.showLeds(`
                . . # # #
                . # . . .
                . # . . .
                . # . . #
                . . . . #
                `)
            basic.showLeds(`
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                . . . . #
                `)
            basic.showLeds(`
                . . # # #
                . # . . .
                . # . . .
                . # . . #
                . . . . #
                `)
            basic.showLeds(`
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                . . . . #
                `)
            basic.showNumber(3)
            basic.showNumber(2)
            basic.showNumber(1)
            basic.clearScreen()
            radio.sendString("Connected")
        }
        if (Appselection1 == 2) {
            basic.showString("light")
            basic.showLeds(`
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                # # # # #
                `)
        }
        if (Appselection1 == 3) {
            basic.showString("Gem miner")
            activateautoclick = 0
            upgrade = 1
            autoclickerupgrade = 4000
            basic.showNumber(Clickgame)
        }
        if (Appselection1 == 4) {
            basic.showString("Golf, dont throw!")
            basic.showNumber(3)
            basic.showNumber(2)
            basic.showNumber(1)
            basic.showString("GO!")
            basic.pause(100)
            basic.showString("" + (input.acceleration(Dimension.X)))
        }
        if (Appselection1 == 5) {
            record.setSampleRate(1000, record.AudioSampleRateScope.Recording)
            record.setSampleRate(2000, record.AudioSampleRateScope.Playback)
            basic.showLeds(`
                . . . # .
                . # . . #
                # # . . #
                . # . . #
                . . . # .
                `)
            record.setMicGain(record.AudioLevels.Low)
            record.startRecording(record.BlockingState.Blocking)
        }
        if (Appselection1 == 6) {
            basic.showString("Temp")
            basic.showNumber(input.temperature())
            serial.writeLine("" + (input.temperature()))
            basic.showLeds(`
                . . # . .
                . # . # .
                . . # . .
                . . . . .
                . . . . .
                `)
            basic.showString("C")
            basic.clearScreen()
        }
        if (Appselection1 == 7) {
            basic.showString("Tilt game")
            input.calibrateCompass()
        }
        if (Appselection1 == 8) {
            basic.showString("send money")
            radio.sendNumber(Money)
        }
        if (Appselection1 == 9) {
            basic.showIcon(IconNames.EighthNote)
            music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
        }
        if (Appselection1 == 10) {
            basic.showIcon(IconNames.EighthNote)
            basic.showIcon(IconNames.No)
            music.setBuiltInSpeakerEnabled(false)
        }
        if (Appselection1 == 11) {
            basic.showIcon(IconNames.EighthNote)
            basic.showIcon(IconNames.Yes)
            music.setBuiltInSpeakerEnabled(true)
            music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
        }
        if (Appselection1 == 12) {
            basic.showString("Restart")
            control.reset()
        }
        if (Appselection1 == 13) {
            basic.showString("" + (control.deviceSerialNumber()))
            basic.showString(control.deviceName())
            serial.redirectToUSB()
        }
        if (Appselection1 == 14) {
            Radio_frequency_channel += 1
            radio.setGroup(Radio_frequency_channel)
            basic.showNumber(Radio_frequency_channel)
            if (Radio_frequency_channel == 9) {
                Radio_frequency_channel = 0
            }
        }
    }
})
radio.onReceivedString(function (receivedString) {
    basic.showLeds(`
        . . # . .
        . . # . .
        . . # . .
        . . . . .
        . . # . .
        `)
    music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.InBackground)
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    serial.writeLine("b")
    Appselection1 += -1
    if (Appselection1 == -1) {
        Appselection1 = 0
    }
    if (shakestart == 1) {
        if (Appselection1 == 1) {
            basic.showLeds(`
                . . . . .
                . . . # #
                . . # . .
                . . # . #
                . . . . #
                `)
        }
        if (Appselection1 == 2) {
            basic.showLeds(`
                # . # . #
                . # # # .
                # # # # #
                . # # # .
                # . # . #
                `)
        }
        if (Appselection1 == 3) {
            basic.showLeds(`
                . # # # .
                # # . . .
                # . # . .
                # . . # .
                . . . . #
                `)
        }
        if (Appselection1 == 4) {
            basic.showLeds(`
                . . . # .
                . . # . .
                . # . . .
                . # . . .
                # # # . .
                `)
        }
        if (Appselection1 == 5) {
            basic.showLeds(`
                . . . # .
                . # . . #
                # # . . #
                . # . . #
                . . . # .
                `)
        }
        if (Appselection1 == 6) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # # . # #
                . # # # .
                . . # . .
                `)
        }
        if (Appselection1 == 7) {
            basic.showLeds(`
                # # . . #
                # # . # #
                . . . . #
                . . . # .
                # # # . .
                `)
        }
        if (Appselection1 == 8) {
            basic.showLeds(`
                . # # # .
                # . # . .
                . # # # .
                . . # . #
                . # # # .
                `)
        }
        if (Appselection1 == 9) {
            basic.showIcon(IconNames.QuarterNote)
        }
        if (Appselection1 == 10) {
            basic.showIcon(IconNames.No)
        }
        if (Appselection1 == 11) {
            basic.showIcon(IconNames.Yes)
        }
        if (Appselection1 == 12) {
            basic.showLeds(`
                . . . # .
                . # # # #
                # . . # .
                # . . . .
                . # # # .
                `)
        }
        if (Appselection1 == 13) {
            basic.showLeds(`
                . # . # .
                # # # # #
                . # . # .
                # # # # #
                . # . # .
                `)
        }
        if (Appselection1 == 14) {
            basic.showLeds(`
                . . # # #
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                `)
        }
    }
})
input.onPinPressed(TouchPin.P1, function () {
    serial.writeLine("P1")
    if (Money >= 20) {
        upgrade += 7
        Money += -20
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    } else {
        music.play(music.createSoundExpression(WaveShape.Noise, 2476, 1, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.UntilDone)
    }
})
input.onGesture(Gesture.Shake, function () {
    serial.writeLine("Shake")
    if (upgrade >= 1) {
        if (randint(0, 49) == 2) {
            music.play(music.tonePlayable(587, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
            Clickgame += 20
        } else {
            music.play(music.tonePlayable(131, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
            Clickgame += upgrade
        }
    }
})
radio.onReceivedMessage(RadioMessage.B, function () {
    serial.writeLine("b")
    Appselection1 += -1
    if (Appselection1 == -1) {
        Appselection1 = 0
    }
    if (shakestart == 1) {
        if (Appselection1 == 1) {
            basic.showLeds(`
                . . . . .
                . . . # #
                . . # . .
                . . # . #
                . . . . #
                `)
        }
        if (Appselection1 == 2) {
            basic.showLeds(`
                # . # . #
                . # # # .
                # # # # #
                . # # # .
                # . # . #
                `)
        }
        if (Appselection1 == 3) {
            basic.showLeds(`
                . # # # .
                # # . . .
                # . # . .
                # . . # .
                . . . . #
                `)
        }
        if (Appselection1 == 4) {
            basic.showLeds(`
                . . . # .
                . . # . .
                . # . . .
                . # . . .
                # # # . .
                `)
        }
        if (Appselection1 == 5) {
            basic.showLeds(`
                . . . # .
                . # . . #
                # # . . #
                . # . . #
                . . . # .
                `)
        }
        if (Appselection1 == 6) {
            basic.showLeds(`
                . . # . .
                . # # # .
                # # . # #
                . # # # .
                . . # . .
                `)
        }
        if (Appselection1 == 7) {
            basic.showLeds(`
                # # . . #
                # # . # #
                . . . . #
                . . . # .
                # # # . .
                `)
        }
        if (Appselection1 == 8) {
            basic.showLeds(`
                . # # # .
                # . # . .
                . # # # .
                . . # . #
                . # # # .
                `)
        }
        if (Appselection1 == 9) {
            basic.showIcon(IconNames.QuarterNote)
        }
        if (Appselection1 == 10) {
            basic.showIcon(IconNames.No)
        }
        if (Appselection1 == 11) {
            basic.showIcon(IconNames.Yes)
        }
        if (Appselection1 == 12) {
            basic.showLeds(`
                . . . # .
                . # # # #
                # . . # .
                # . . . .
                . # # # .
                `)
        }
        if (Appselection1 == 13) {
            basic.showLeds(`
                . # . # .
                # # # # #
                . # . # .
                # # # # #
                . # . # .
                `)
        }
        if (Appselection1 == 14) {
            basic.showLeds(`
                . . # # #
                . # . . .
                # . . # #
                # . # . .
                # . # . #
                `)
        }
    }
})
radio.onReceivedValue(function (name, value) {
    Money = 0
})
input.onGesture(Gesture.LogoDown, function () {
    display.rotateTo(display.Direction.UpsideDown)
})
buttonClicks.onButtonHeld(buttonClicks.AorB.A, function () {
    serial.writeLine("a held")
    if (appunlock == 1) {
        basic.showNumber(Clickgame)
    }
})
let Radio_frequency_channel = 0
let autoclickerupgrade = 0
let activateautoclick = 0
let Appselection1 = 0
let upgrade = 0
let Clickgame = 0
let Money = 0
let appunlock = 0
let shakestart = 0
music.play(music.stringPlayable("G A C5 G A - - - ", 300), music.PlaybackMode.UntilDone)
basic.showLeds(`
    . # . # .
    . # . # .
    . # . # .
    . # . # .
    . . # . .
    `)
basic.pause(100)
basic.showLeds(`
    . # # # .
    . . . # .
    . # # # .
    . . . # .
    . # # # .
    `)
basic.pause(100)
basic.showLeds(`
    . . . . .
    . . . . .
    . . . . .
    . . . . .
    . . # . .
    `)
basic.pause(100)
basic.showLeds(`
    . # # # .
    . # . # .
    . # # # .
    . . . # .
    . . . # .
    `)
radio.setGroup(0)
for (let index = 0; index < randint(1, 2); index++) {
    basic.showLeds(`
        . . . . .
        . # # . .
        . # . . .
        . . . . .
        . . . . .
        `)
    basic.pause(1)
    basic.showLeds(`
        . . . . .
        . # # # .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.pause(1)
    basic.showLeds(`
        . . . . .
        . . # # .
        . . . # .
        . . . . .
        . . . . .
        `)
    basic.pause(1)
    basic.showLeds(`
        . . . . .
        . . . # .
        . . . # .
        . . . # .
        . . . . .
        `)
    basic.pause(1)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . # .
        . . # # .
        . . . . .
        `)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . # # # .
        . . . . .
        `)
    basic.pause(1)
    basic.showLeds(`
        . . . . .
        . . . . .
        . # . . .
        . # # . .
        . . . . .
        `)
    basic.pause(1)
    basic.showLeds(`
        . . . . .
        . # . . .
        . # . . .
        . # . . .
        . . . . .
        `)
    basic.pause(1)
}
basic.showIcon(IconNames.Yes)
basic.pause(1000)
basic.clearScreen()
shakestart = 1
appunlock = 1
basic.forever(function () {
    if (input.temperature() >= 42) {
        for (let index = 0; index < 4; index++) {
            music.play(music.tonePlayable(988, music.beat(BeatFraction.Whole)), music.PlaybackMode.LoopingInBackground)
            basic.showLeds(`
                # # . # #
                # # . # #
                . . . . .
                . # # # .
                # . . . #
                `)
            basic.showLeds(`
                . . # . .
                . . # . .
                . . # . .
                . . . . .
                . . # . .
                `)
        }
        power.lowPowerEnable(LowPowerEnable.Allow)
        power.lowPowerRequest()
    }
})
