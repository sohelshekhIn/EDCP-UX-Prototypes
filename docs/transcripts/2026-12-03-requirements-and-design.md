# Requirements and design meeting, December 3, 2026

Cleaned copy of the Teams captions. The original stays outside this repo.

- **Date:** December 3, 2026. The date comes from the recording file name, `eAgency Requirements _ Design-20261203_133328`. The captions themselves do not state the date.
- **Length:** about 1 hour.
- **Who spoke:** Nabeel Hasan and Christopher Brzuchalski from MPBSDP; Thelesa Riley, Stephanie Costantino, Jasmit Jadoria and Cameron Viegas from TBS.
- **What was changed:** caption lines were joined into turns. Speaker names were kept. No email addresses or phone numbers were in the captions. The words were not rewritten.
- **Read it with care:** the captions are automatic and often wrong. Use [../decisions.md](../decisions.md) for what was decided. This meeting is later than Workshop 1, so it can correct or add to what was said on November 4.

**0:00:03 Nabeel Hasan**: Details for the Excel. Give me one SEC. HeHim. So I think this was the largest one, right? I just thought maybe we can start off from here. So I just created a column O, and this is good. So basically, you're just looking at the original mandate review cycle. And in some cases, we didn't really need to build anything, right? So they won't really be a PBI per se, I'm assuming, because it's already there. But we may get certain things that would be helping to explain on the dev side. But so I'm just going to ignore the ones that are on the yes, because there's nothing to build there, right? So there is no PBI to create. Is that okay?

**0:01:04 Thelesa Riley**: Yeah, makes sense.

**0:01:06 Nabeel Hasan**: Okay, good stuff. People can hear me? Okay.

**0:01:10 Stephanie Costantino**: Yeah, sorry, I couldn't get myself off mute.

**0:01:12 Thelesa Riley**: Me too.

**0:01:12 Nabeel Hasan**: A noise. Yeah, yeah. No, one of the students stepped on my headset

**0:01:15 Thelesa Riley**: Yeah.

**0:01:19 Nabeel Hasan**: here, so my headset is a little bit not working that much, so that's why I was asking. Sorry. Okay, good stuff. Okay,

**0:01:26 Stephanie Costantino**: All good.

**0:01:28 Nabeel Hasan**: so the next one was the review status, right? And for the review status, we had it. partially confirmed, right? It was the not started in progress complete. We know that there is the in hold aspect. So that's what we're just, you know, adding, which you've added here. So just wanted to, you know, add a bit more clarity on the on hold, right? So we understand that it's something that could be something that you would have a kickoff date. And then it could actually get on hold and it could be on hold for quite a while, indefinitely is what we understood, right? So we're just trying to understand that if it's going to be on hold, right? Do we, you know, it's, I guess it's supposed to be not started then? Or, or is not started different from, yeah.

**0:02:14 Thelesa Riley**: At. Sorry, I don't know if you were opening it up,

**0:02:21 Nabeel Hasan**: Yeah.

**0:02:21 Thelesa Riley**: but on hold is different than not started. Not started is pretty much nothing has been implemented or started, but on hold means that any time through that trajectory or that timeline, it could be put on hold, right? So something could be started. But then for some other reason, beyond our control or some other nuance,

**0:02:39 Nabeel Hasan**: Mhm.

**0:02:43 Thelesa Riley**: it could be put on hold.

**0:02:46 Nabeel Hasan**: Okay, so initially we would always be, default would be not started, right? Then we could add in our kickoff dates, final, all those dates,

**0:02:52 Thelesa Riley**: Yeah.

**0:02:55 Nabeel Hasan**: and then at that point it could, the moment we put in a kickoff date, I guess that is what changes the status to be in progress, right? And then while it's in progress, you're saying. it can then be put on hold and that on hold would trump all the other statuses, right? Meaning it would be an on hold until we put it back in progress and then it could go to complete and TBMBC approved.

**0:03:20 Thelesa Riley**: Correct.

**0:03:21 Nabeel Hasan**: Is that the, okay, okay, so this is good. Okay.

**0:03:25 Thelesa Riley**: Team, feel free to provide input here if I'm

**0:03:26 Nabeel Hasan**: Yes.

**0:03:29 Thelesa Riley**: mistaken. or missing something.

**0:03:32 Stephanie Costantino**: No, I think you're good. Yeah, all good.

**0:03:34 Thelesa Riley**: Okay.

**0:03:34 Nabeel Hasan**: Okay, good, good stuff. Okay, so that's amazing. We can then, yeah, so that's all fine. And there will be no... So if I jump to the outstanding items module, Stephanie. Are we looking at to have things that are on hold would be outstanding, I guess? I'm just trying to tie it back to the outstanding items aspect, right? Because we had that binary of things are either outstanding or they're not outstanding, right? So if something is on hold, then is that considered its outstanding?

**0:04:20 Stephanie Costantino**: I think we may have to think more about this one. So in terms of the statuses for and how we're capturing things in the outstanding

**0:04:28 Nabeel Hasan**: Mm.

**0:04:29 Stephanie Costantino**: items module, I think it may end up, and again,

**0:04:31 Nabeel Hasan**: Mhm.

**0:04:32 Stephanie Costantino**: team jump in and correct me if I'm wrong, but it may end up being more on like the

**0:04:33 Nabeel Hasan**: Mhm.

**0:04:38 Stephanie Costantino**: minutes reporting backside.

**0:04:40 Nabeel Hasan**: Okay.

**0:04:40 Stephanie Costantino**: I don't know what they'd have to do, what would put them in an outstanding status for this.

**0:04:46 Nabeel Hasan**: Mhm.

**0:04:47 Stephanie Costantino**: Um, I see Jasmit coming off, so maybe I'll...

**0:04:50 Jasmit Jadoria**: I think it would push it into outstanding. Like say, there's a report back and they're past the report back due date. That is when something would get pushed into outstanding.

**0:04:58 Nabeel Hasan**: Okay. Okay, so it would have to be qualified with the

**0:05:04 Thelesa Riley**: So I guess...

**0:05:06 Nabeel Hasan**: dates then.

**0:05:08 Thelesa Riley**: Yeah, so I don't think on hold, on anything that's on hold wouldn't move into, it wouldn't, it shouldn't be part of outstanding, right? Because that, right.

**0:05:17 Jasmit Jadoria**: Yep, that's correct. On hold would also be like on the scheduling side of things, right? So it wouldn't even make it that far. But I think the outstanding piece would be related to where ministry users have a role, and that's only the minute side.

**0:05:33 Nabeel Hasan**: Minutes. Okay. Okay. Perfect. Okay, so that's clear. Thank you. This one was the at a glance. Counts? Give me one second, I'm just trying to find my... Just gonna move that to the side. So, just looking at the these sort of, so, so all of these statuses, the in progress, the not started, the complete, they have nothing to do with the outstanding. The outstanding would just be in this sort of area, if, if, if we are in going back to Jasmit. the outstanding item, if it's insufficient update or if there is a minute in progress that has gone beyond its timeline date, I guess. So would it be these two, I guess, that would be considered outstanding if they're going beyond a timeline.

**0:06:51 Jasmit Jadoria**: Yeah, I think it's anything that requires an action from the ministry.

**0:06:56 Nabeel Hasan**: Okay. Okay, okay.

**0:06:59 Jasmit Jadoria**: Because there's a when we enter a minute into the playground, we have to input, I think, that the report back date or the due date,

**0:07:06 Nabeel Hasan**: Yes.

**0:07:06 Jasmit Jadoria**: so it would be tied to that.

**0:07:09 Nabeel Hasan**: Okay, yeah, okay, because usually the report back date is not done until it's done done, right? So that's why it's as long as to me the date is when it's complete.

**0:07:24 Stephanie Costantino**: Sorry, what do you mean by that? Nabeel to you to the date that is complete, which date?

**0:07:31 Nabeel Hasan**: Um...

**0:07:32 Stephanie Costantino**: Like when the whole, when the whole of the mandate review signed off.

**0:07:37 Nabeel Hasan**: Yeah, so when we when we get into uh the dates. Um... Give me one sec. So if we've got something like this and we get into the dates, these dates are only put in once things are completed, right? So if we're in one of these states here, as long as there is no date and it's still, you know, the, it's like, you know, ministry area, then I would assume that because there is no date that it's still outstanding, there could be outstanding here, there could be outstanding here. But there is no date, correct?

**0:08:16 Stephanie Costantino**: So we, I don't think we asked for due dates for the final report, right? I think it's just that they, when they get it, they come in and they input the date that

**0:08:26 Nabeel Hasan**: Right, right.

**0:08:28 Stephanie Costantino**: it was received. So I think what we're looking for in terms of the outstanding goes into like the action that need to be taken and whether or not they've taken those actions. So if we're issuing something on our side out to a ministry for a response, then they need to respond. It would go into their outstanding items. And then I guess once they provide a response, that it would, I guess, come back out of the outstanding, like come off of their outstanding.

**0:08:57 Nabeel Hasan**: Mhm.

**0:08:57 Stephanie Costantino**: items list and let me know, Tim, if that's sort of the logic that you're

**0:08:59 Nabeel Hasan**: Okay.

**0:09:03 Stephanie Costantino**: thinking too, but it's really on the minutes side. It's known on this scheduling and sort of like mandate review management side.

**0:09:17 Nabeel Hasan**: Okay. Okay, so this is clear then. I think we're fine. We understood the on hold aspect. Thanks, Stephanie. And we'll look at the on the carding side. So when we go back on the dashboard, there will be one here that would be on hold, as this is stating that they would want separate counts for the on hold. And separate for the report backs, so we will look into that as a change. This one was the queues, so... So this one is, what is it saying? The 2 pages. So the way that this was that if we go back to our mock-up here and we look at something that's in the minutes, we thought that this minute, these minutes, but we talked about this I think last Tuesday, right? That you said you wanted something below this that would actually add the specific details. Right? Because from our perspective, we're showing that the minutes are separate. And if this was an AGB, then you will see all the minutes, not specific to an agency.

**0:10:36 Jasmit Jadoria**: So I can speak to a little bit to this and everyone else please feel free to

**0:10:36 Nabeel Hasan**: Gurr. Sure.

**0:10:42 Jasmit Jadoria**: jump in. So if you can scroll up to the top.

**0:10:46 Nabeel Hasan**: Mhm.

**0:10:47 Jasmit Jadoria**: If you click on, if you go back to the dashboard.

**0:10:51 Nabeel Hasan**: Nazari, yeah.

**0:10:53 Jasmit Jadoria**: Okay, so we have this current view.

**0:10:57 Nabeel Hasan**: Mhm.

**0:10:57 Jasmit Jadoria**: This is currently a combination of both the scheduling side and the minute side. What we need are two separate views. So we would consider this to be the scheduling side, which is why we've asked for certain points to be removed. I think some of them were like the

**0:11:13 Nabeel Hasan**: Right, yeah.

**0:11:15 Jasmit Jadoria**: overdue next section.

**0:11:16 Nabeel Hasan**: Correct, correct. All these ones, yeah.

**0:11:17 Jasmit Jadoria**: Then we need, yes, then we need another view like this for

**0:11:21 Nabeel Hasan**: Right.

**0:11:21 Jasmit Jadoria**: the minutes. There needs to be two separate views because it's two separate stages of the

**0:11:29 Nabeel Hasan**: Mhm.

**0:11:29 Jasmit Jadoria**: process. And then that's where we, so if we have another dashboard like this that's focused on minutes, that's where we want the list of minutes.

**0:11:37 Nabeel Hasan**: The.

**0:11:38 Jasmit Jadoria**: If you go into the specific agency and then look, we look for the list of minutes, like

**0:11:42 Nabeel Hasan**: Right.

**0:11:44 Jasmit Jadoria**: That's helpful, but it's not what we're looking for.

**0:11:44 Nabeel Hasan**: Like this, yeah. Okay.

**0:11:47 Jasmit Jadoria**: We need the full list of minutes. So I know we'll talk about that when we

**0:11:49 Nabeel Hasan**: Okay.

**0:11:51 Jasmit Jadoria**: get to the Word doc as well, but maybe that will kind of help

**0:11:54 Nabeel Hasan**: Yeah.

**0:11:55 Jasmit Jadoria**: understand what the difference is, but we need two essentially dashboards, one which will be focused on scheduling and one which will be focused on the

**0:12:03 Nabeel Hasan**: Mhm.

**0:12:04 Jasmit Jadoria**: minutes. And then if you're referring to the current status, I can speak a little bit more to that if once you're ready for that.

**0:12:13 Nabeel Hasan**: Okay. Okay, that's fine. And by the way, when you're looking at the PDF aspect, right, I think the PDF document is kind of really dated now because the PDF document was put in workshop 2, I believe, just to show at a high level. But the integrated mock-up that you've been working on, you know, as a team, that shows the requirements baked in together, right? So the PDF. screenshots that we had are now kind of quite old. Um... So, the next one is, this one is... Dashboard, calculate next action and owner. So this one was... Right, so you spoke to this, right? AGB wants this information visible in separate minutes, and it would not be by agency, it would be by AGB looking at everything.

**0:13:18 Thelesa Riley**: Correct.

**0:13:18 Jasmit Jadoria**: Yeah, it will be the full list of minutes.

**0:13:20 Nabeel Hasan**: Okay, okay. Yeah, this list is not shown. Yes, so I understood that loud and clear. That's perfect. Then moving on. So this one is the date correction, show status, right? So I think we had seen this, that remember I had taken something that was like on the TBMBC approved and we had removed that date. And this is where I would say if we're changing a date in the TBMBC approved, there was a message that came up and it would show that do you want to proceed because it's going to proceed. push you back to completed status. It won't push you in the TBMBC MVC approved status. So wasn't that what we were looking at? So if I were to go... Let's say I were to go and is it? Right, so we're in here, right? So if I were to basically go ahead and... Edit the dates, and I see these dates, and I would have just... Um... Remove these dates. And then I will say, it's going to say, saving these dates will move your TBMBC approved status to completed status. And if I were to say save, right, then it moved from, initially we had TBMBC here, but because that date is gone, then we pushed it back to complete. So you were just looking at the workflow as I understand it, right? Is that? what this is about. Show, show status before saving, and...

**0:15:00 Thelesa Riley**: Correct.

**0:15:00 Jasmit Jadoria**: Sorry, okay, perfect, because I was like, I can't find this on the Excel. I'm glad to say, you know.

**0:15:06 Nabeel Hasan**: Okay, okay, okay, okay. So this is like 036. Sorry, I my screen here is limited. I made it large. Okay. Make it a bit more larger, yeah.

**0:15:17 Thelesa Riley**: Yeah, all good. Yeah.

**0:15:20 Nabeel Hasan**: Yeah. Okay, so just moving to the next one. Questionnaire status. Right, so this is on the enhanced, right? And this one is saying that we currently

**0:15:35 Thelesa Riley**: Mhm.

**0:15:38 Nabeel Hasan**: have it shows not started and progress completed. As you requested, we would have a questioner completed status, yes, no. So we're assuming that, like, so if we go back to, let's say, something that would have enhanced review, right? So, at house review, we have the questionnaire state being completed. and then we have the completed completed date and then we have the last refresh date. So are we then saying that, you know, the not started in progress completed, those are the three that we had. Are we saying that we now need to have a, like, is that workflow impacted or are we saying that we want just another field? Because we do have a. a questionnaire over here, which just shows it's completed. Are you saying that there should be like a radio button here to say if it's yes or no, as opposed to a status that we put in based on our own internal system logic on the comprehensive review or the enhanced matter review if it's completed or not? Is it?

**0:16:40 Thelesa Riley**: Which screen are you on right now? I don't think, I'm not sure if you're on the right screen.

**0:16:46 Nabeel Hasan**: So let me, yeah, so if I were to go and find,

**0:16:48 Thelesa Riley**: Yeah.

**0:16:49 Nabeel Hasan**: let's say I want to go in streams and I want to look at the enhanced, right?

**0:16:52 Thelesa Riley**: Yeah.

**0:16:53 Nabeel Hasan**: We get the agri-food one. Let me open that and then I will go, when I'm in my, you know, for that specific, I will go and enhanced review. Right now we have 3 fields for the enhanced review, which we had taken from the ones in yellow here, right? We had the flag. We had the questionnaire status. We had the completion date. We had the review link. This was removed from scope. This one is not applicable. And then the last refresh meaning. So we have some questions there. So what we're asking was. That what this is, yeah.

**0:17:27 Thelesa Riley**: Yeah, I think. I think based on our last meeting that we had before, we decided to get rid of those not started in progress completed and just

**0:17:37 Nabeel Hasan**: Okay.

**0:17:37 Thelesa Riley**: change it to a yes and no.

**0:17:40 Nabeel Hasan**: Okay, perfect.

**0:17:41 Thelesa Riley**: Yeah, just to streamline things, because after speaking to the unit, like they didn't need those three status updates, if you want to call it. They just wanted a yes or no in the date if it's yes, so like a dropdown.

**0:17:57 Nabeel Hasan**: Okay. So it won't be system generated.

**0:18:08 Thelesa Riley**: No.

**0:18:09 Nabeel Hasan**: And I will say, I'll just have to go back to my PBS and say, remove the not started. This logic goes away. We're going to remove that. Okay, no problem.

**0:18:16 Thelesa Riley**: Yeah.

**0:18:18 Stephanie Costantino**: Can I ask a question on this one though? So when you're saying that it's not

**0:18:20 Nabeel Hasan**: Sure.

**0:18:23 Stephanie Costantino**: system generated, are we then asking like a...

**0:18:24 Nabeel Hasan**: Yeah. human beings to kind of fill that in, right? Yeah.

**0:18:30 Thelesa Riley**: Yeah, like it would be a box to cheque off, right? A checkbox, yes or no, right? Yeah.

**0:18:34 Nabeel Hasan**: Yeah, or a radio button. I don't know. Regan is our guy. He's starting next week, so the moment he comes in, we're going to ask him on the design. But yes, it would be user input on the questionnaire. What did you say? Questionnaire completed, question mark,

**0:18:48 Thelesa Riley**: Stuff.

**0:18:48 Nabeel Hasan**: right? So it would be that. That questionnaire completed would take the place of this. And the user would have the ability to, you know, do a yes or a no, whether it's a drop-down or a radio button, we'll figure that out.

**0:19:00 Thelesa Riley**: And then if it's a yes, a drop-down for to enter a date, right?

**0:19:05 Nabeel Hasan**: Uh...

**0:19:06 Thelesa Riley**: completed date because if it's yes, right, that still needs to be there.

**0:19:08 Nabeel Hasan**: Ohh, OK. Okay, so that would be user entered as well.

**0:19:13 Stephanie Costantino**: Elena. Can I, before we go too far on this one, can I just...

**0:19:16 Nabeel Hasan**: Yes, yes, yes.

**0:19:19 Stephanie Costantino**: Can I just catch up with my mind? So, I'm what I'm thinking is...

**0:19:21 Nabeel Hasan**: Sure. Mhm.

**0:19:25 Stephanie Costantino**: I think we still want like the system to pull the completion status from the module automatically instead of us having to come in and do it yes. No, since it is already recorded as a status somewhere else in the system, I think it'd just be one less thing for.

**0:19:43 Nabeel Hasan**: Users.

**0:19:44 Stephanie Costantino**: the team to do. It's just that we don't, I think what we're saying here isn't that

**0:19:46 Nabeel Hasan**: K.

**0:19:49 Stephanie Costantino**: we want to go in and do it ourselves. I think it's just that we don't need

**0:19:53 Nabeel Hasan**: Yeah.

**0:19:54 Stephanie Costantino**: those, like, I guess, more granular statuses. It's just sort of in progress or, or sorry. Yeah, but I think it can, like,

**0:19:59 Thelesa Riley**: A timeline, yeah.

**0:19:59 Nabeel Hasan**: Mm. This one, the not started in progress completed, because that's what we're getting from the system as it's built today.

**0:20:04 Stephanie Costantino**: Yeah, I think it's...

**0:20:07 Nabeel Hasan**: We have a not started, we have in progress, we have completed.

**0:20:07 Thelesa Riley**: No. OK.

**0:20:12 Nabeel Hasan**: So.

**0:20:13 Thelesa Riley**: Yeah, I don't.

**0:20:16 Nabeel Hasan**: Yeah. Agency, yeah, yeah. Mhm.

**0:20:23 Stephanie Costantino**: fine, but once it's completed, then that would translate over

**0:20:23 Nabeel Hasan**: Mhm.

**0:20:27 Stephanie Costantino**: automatically to this module with a date stamp. But I think we're just simplifying it. It's not that we want to come in and update it ourselves. I think that's what I think that was my understanding.

**0:20:42 Nabeel Hasan**: Okay, so I'm just wondering then, if that's the case, then we should leave it as is, right? That rather than the human being going and putting in is the questionnaire completed, for them to go ahead, go into, you know, the eAgency and cheque whether that it would be system doing the work for them, that it would actually just tell them. This is more of an informational that What's the three statuses in a questionnaire for enhanced mandate? Is it not started? Is it, where did it go? Not started, in progress, or is it completed? And if it is completed, then that completed, I think we probably put in a date there, completed completion date. and that would automatically be a system generated date. So you're saying leave this like this, Stephanie, if I understand that?

**0:21:28 Stephanie Costantino**: I'm sorry, go ahead, Julisa. Yeah.

**0:21:28 Thelesa Riley**: Yep.

**0:21:29 Nabeel Hasan**: Correctly.

**0:21:31 Thelesa Riley**: Yeah, just to add, I guess the question is,

**0:21:33 Nabeel Hasan**: Yeah.

**0:21:34 Thelesa Riley**: does that exist right now? Like that kind of what we're talking about or what Steph just said, does that exist right now in the enhanced mandate review? Is that a data point that we can pull? Can we pull those three right now? Or really is it simply a yes or no? But from the system, I mean.

**0:21:54 Nabeel Hasan**: I, I, well, I, we know that comprehensive, it's there right today. Yeah, I, I,

**0:22:01 Thelesa Riley**: Those three.

**0:22:02 Nabeel Hasan**: I believe so. I, I would, but I would have to confirm this,

**0:22:03 Thelesa Riley**: Okay.

**0:22:08 Nabeel Hasan**: by the way, with the with the dev side, but... Like, you know, so not AGB, but let's say if we go to, you know, health and we were to go to... Where is it? Agency, this one review. We do have these not submitted and you know, these sort of statuses. And once you get into it, you'll have the. .. you know, these statuses sort of thing, right? That you've got no data, but I don't think that the system status is not this. The system status, as I understand it, is not completed, in progress, or completed.

**0:22:44 Thelesa Riley**: Mhm.

**0:22:44 Nabeel Hasan**: And completed would be when it's, I believe, when it's submitted. See this?

**0:22:48 Thelesa Riley**: Send it.

**0:22:50 Nabeel Hasan**: So we use this logic. This is what's in the DB database.

**0:22:52 Thelesa Riley**: Got it.

**0:22:55 Nabeel Hasan**: And, and that's why, as I understood it, that's why, actually, I'm saying that we're gonna kind of go with these, because I think this gets too convoluted. Like, if I were to, you know, do the, where is it, where does it go? If I were to do the no data and review data, that seems a little bit... Too much in the weeds, but it's up to you if, yeah.

**0:23:13 Thelesa Riley**: Yeah. No, no, no, that's fine. It's just more matching that this logic

**0:23:16 Nabeel Hasan**: OK.

**0:23:18 Thelesa Riley**: here to what we're asking with those with those headings, right?

**0:23:19 Nabeel Hasan**: With. Yeah.

**0:23:22 Thelesa Riley**: Not started in purpose completed. Just wants to make sure that definition

**0:23:25 Nabeel Hasan**: Okay.

**0:23:26 Thelesa Riley**: or that functionality already exists under like obviously different label,

**0:23:29 Nabeel Hasan**: Yes.

**0:23:31 Thelesa Riley**: right? But if it already exists.

**0:23:31 Nabeel Hasan**: Yeah, yeah, we'll have to do some mapping and everything, but we're just going to take from

**0:23:34 Thelesa Riley**: Yeah.

**0:23:36 Nabeel Hasan**: something that's built, right, as I understand is being used,

**0:23:39 Thelesa Riley**: Yeah.

**0:23:39 Nabeel Hasan**: and we're just going to start populating it on behalf. So then I'm just going to remove this portion here that we're not doing the yes, no. It's not, it will be system generated, right?

**0:23:49 Thelesa Riley**: Cool.

**0:23:50 Stephanie Costantino**: Yeah, system generated, please.

**0:23:50 Nabeel Hasan**: System generated. Will continue. Okay, which I think will be more value add for you. I mean, people are already doing quite a lot, so let's let the system do some work as well. Okay, so that's, yeah.

**0:24:03 Stephanie Costantino**: Sorry to jump in. Jasmit and I have to jump into another call right now, unfortunately. So we got to go,

**0:24:08 Nabeel Hasan**: Okay.

**0:24:09 Stephanie Costantino**: but thank you everyone for your time.

**0:24:10 Nabeel Hasan**: Okay. Thank you, thank you. Thelesa, can you stay then, or are we okay?

**0:24:12 Thelesa Riley**: Things.

**0:24:12 Jasmit Jadoria**: Thank you.

**0:24:15 Thelesa Riley**: Yeah, I could say. If any questions come up, we can bring it forward to another meeting. That's fine.

**0:24:20 Nabeel Hasan**: Amazing, amazing. Thank you so much. Okay, so this one is good. We'll keep it as is. And then when I get to the requirement level, you'll see the details there. This one, the data link, we're passing on this right now because this is linked to requirement 10.2, which belongs to the... design work that we're still looking into, right,

**0:24:45 Thelesa Riley**: Yeah.

**0:24:45 Nabeel Hasan**: which is the historical upload and that sort of thing for previously completed mandate reviews that have been done in the past manually. I think there's some things that we are still mulling over compared to, remember that list that you'd given us? Where'd it go?

**0:25:00 Thelesa Riley**: Mhm, mhm.

**0:25:00 Nabeel Hasan**: This one? Wrong screen. We're looking at this list, and you know, if this is what's being done today, Thelesa, it's quite bare bones, because when we're going to be building the new system, right? The new system will have things that are considered required, right? Like, like when we go here. you know, this is required, this is required, this is required. So I haven't done a complete mapping, but there's certain things that are not in the Excel, which we consider required. So.

**0:25:34 Thelesa Riley**: Okay, so yeah, I guess the thing would be, yeah, so I guess the first,

**0:25:34 Nabeel Hasan**: You know, yeah, there's a bit of a discrepancy, yeah.

**0:25:38 Thelesa Riley**: so what we just gave you was a sample, right, of what it is today.

**0:25:41 Nabeel Hasan**: Yeah.

**0:25:42 Thelesa Riley**: So I guess based on like the requirements in the system, like I guess you guys can propose additional columns or what can be removed.

**0:25:52 Nabeel Hasan**: Yeah.

**0:25:52 Thelesa Riley**: And we'll see what we have on our end and see if we can come to a happy medium.

**0:25:58 Nabeel Hasan**: Yeah, yeah, yeah. This stuff seemed okay on the enhanced because it's more just the minutes and the status. But on this side,

**0:26:04 Thelesa Riley**: Yeah.

**0:26:05 Nabeel Hasan**: I think when we're just kicking it off, we have a lot more. And we understand that this is passed. You may just need to put something in, like, you know, just something in so that the system accepts it. Because what we didn't want was that the historical upload thing is looking at. a more watered down version of the requirements that when you're importing into the system is going to look at something that's very different on the dashboard. You know, I mean, we don't want two versions of the truth

**0:26:33 Thelesa Riley**: Okay.

**0:26:34 Nabeel Hasan**: in essence, right? So that's what we're saying. Anyway, it's two. I could continue, but if you wanted to, you know. have it for next Tuesday, we can do that too. If people are okay to continue, I could continue, but your call.

**0:26:49 Thelesa Riley**: Yeah, let's see where we're at on the list. I think we're almost done, right? So I just want to see what's left. Like those ones were easy to go through. Let's see what else is left.

**0:26:57 Nabeel Hasan**: Yeah, I think we... Okay, okay. So I'm just going to pass on that. And this one was the last refreshed. And this again for the yellow, which is the comprehensive stuff, the enhanced. So when we're looking at last refreshed, a bit of English there,

**0:27:09 Thelesa Riley**: Yeah.

**0:27:12 Nabeel Hasan**: just trying to understand, it says whenever the link... Data or questionnaire status changed, so the clarity here is that we we is is that we have said that. last refresh date. So we've designed it to be like the last mandate review access date for that module, which means that when the system last checked the comprehensive review module. Right, so last checked, meaning is just kind of a system going in and checking, what's the status of comprehensive review? And that's the date, like let's say 12-3, December the 3rd. But are you saying that you would like when the, you know, comprehensive review was last modified? Like. Which one is it here?

**0:27:56 Thelesa Riley**: That's a good question. I would say last modified. Okay, let's stop here. Or if anyone, hold on, let's see who's on the line still.

**0:28:01 Nabeel Hasan**: The shocker, OK, yeah. Okay.

**0:28:06 Thelesa Riley**: Let's see if anyone from AGU is here. Ohh. No, no one from AGU is here, so I would, I would probably say the.

**0:28:21 Nabeel Hasan**: Yeah.

**0:28:22 Thelesa Riley**: the latter of the two, but I just need some more folks.

**0:28:25 Nabeel Hasan**: You can have both, Thelesa. You can have both. You can have both.

**0:28:27 Thelesa Riley**: We can have both.

**0:28:30 Nabeel Hasan**: I'm just saying to us, there are two separate things. When the system is checking for you, that when the system last checked, and when the data in the comprehensive review was actually modified. Right, so if I...

**0:28:43 Thelesa Riley**: That's what we care about more, the data, right? It doesn't matter,

**0:28:46 Nabeel Hasan**: Data.

**0:28:48 Thelesa Riley**: like anyone can go in and cheque something and save something and do

**0:28:48 Nabeel Hasan**: Mhm. Yeah, when was it modified?

**0:28:52 Thelesa Riley**: nothing, right? It's more about when was a change, yeah, exactly, the modified date.

**0:28:56 Nabeel Hasan**: Okay.

**0:28:57 Christopher Brzuchalski**: Nabeel, what do you mean by when the last time

**0:28:58 Nabeel Hasan**: OK, so this.

**0:29:00 Christopher Brzuchalski**: the system checked?

**0:29:05 Nabeel Hasan**: Because I'm not assuming that this is cheque every day sort of thing, right? It would be like, you know, you're checking daily, weekly, or when you're coming to that page, that would be like a dynamic call out. Or is it that we're doing this every week? I don't know the frequency of the checking.

**0:29:21 Christopher Brzuchalski**: The system's not checking for anything, it's real time.

**0:29:26 Thelesa Riley**: So would save, would save, like if someone pressed save,

**0:29:26 Nabeel Hasan**: Right, yeah.

**0:29:29 Thelesa Riley**: would that trigger something? Because they have to save anyways if they're making a change.

**0:29:33 Nabeel Hasan**: To me, it would be like, if they, I mean, I could come here and I could save this, right? But if I haven't done anything, there's nothing to save, right?

**0:29:40 Thelesa Riley**: Right.

**0:29:41 Nabeel Hasan**: But if I were to go in and materially modify something from zero to, I mean, I mean, this is submitted but completed, but if I were to and I were to say save, I have materially modified something on this comprehensive review. And then that would...

**0:29:53 Thelesa Riley**: And the system, the system will know that, so you do an input and then it will save,

**0:29:54 Christopher Brzuchalski**: Mhm.

**0:29:56 Nabeel Hasan**: Yes.

**0:29:59 Thelesa Riley**: and then we'll have a date or like a status. So I think it's like 2 part, yeah,

**0:30:03 Nabeel Hasan**: Yes.

**0:30:05 Thelesa Riley**: okay.

**0:30:05 Nabeel Hasan**: Yeah, so I'll just say when the comprehensive

**0:30:06 Thelesa Riley**: Hello.

**0:30:09 Nabeel Hasan**: review was last modified, meaning materially changed.

**0:30:12 Christopher Brzuchalski**: See. Yeah, let's use the right words here, Nabeel, because if someone says, like,

**0:30:15 Nabeel Hasan**: Yeah. Yeah.

**0:30:19 Christopher Brzuchalski**: waiting for the system to detect a change, that would require it, like, needing for it to say, like, for example, the e-mail that go out for the, let's say, the reminder emails and everything. it don't know which ones are in the right status and everything. So when you're saying you're waiting for the system to change, it's just, it's a constantly pinging to see, did someone pass this rule?

**0:30:46 Nabeel Hasan**: Mm.

**0:30:46 Christopher Brzuchalski**: When it comes to this comment regarding last modified, for example, it's not constantly pinging to be like.

**0:30:50 Nabeel Hasan**: Mhm.

**0:30:53 Christopher Brzuchalski**: Did someone make a change yet? Did someone make a change yet? Hey, someone made a change. It's not doing that in this case.

**0:30:56 Nabeel Hasan**: Mhm, it it it's it's when we, yeah.

**0:31:00 Christopher Brzuchalski**: All we're doing is pulling the latest date from when the last modified was.

**0:31:01 Nabeel Hasan**: Yeah.

**0:31:04 Christopher Brzuchalski**: So anytime someone makes a save, the system's going to save the last

**0:31:06 Nabeel Hasan**: Mhm.

**0:31:08 Christopher Brzuchalski**: modified date, and we're just pulling that value in. It's not pinging for it.

**0:31:12 Nabeel Hasan**: Okay, so this would be like last modified date.

**0:31:13 Thelesa Riley**: That's okay.

**0:31:16 Nabeel Hasan**: You know, that's what we're looking for. Okay, so we'll actually call it that,

**0:31:18 Thelesa Riley**: Yeah, yeah, exactly.

**0:31:22 Nabeel Hasan**: last modified date. So that would be, once here, would be last. Last modified date. Perfect. Okay, so that one's done. Okay, so you want to just do a quick pulse

**0:31:41 Thelesa Riley**: Yeah, let's keep going; that one is so that one is so easy to

**0:31:42 Nabeel Hasan**: cheque? Let me just put in a marker. Yeah, yeah, yeah. Okay, that one's easy.

**0:31:44 Thelesa Riley**: deal with.

**0:31:47 Nabeel Hasan**: This one is what?

**0:31:48 Thelesa Riley**: Ohh, let's look at that.

**0:31:51 Nabeel Hasan**: Historical. Yeah, so we paused on this because there's some design work happening, which is a little bit beyond me. We just,

**0:31:55 Thelesa Riley**: Yes, we just talked about that.

**0:31:57 Nabeel Hasan**: we're going to pause that one.

**0:31:58 Thelesa Riley**: Yeah.

**0:32:02 Nabeel Hasan**: What is this? Deadline approaching? Okay, so let me digest this. This one.

**0:32:03 Thelesa Riley**: Okay.

**0:32:12 Nabeel Hasan**: Uh, requirement.

**0:32:18 Thelesa Riley**: Okay, so let's go back to this one here. Just the way the functionality works,

**0:32:18 Nabeel Hasan**: Yeah, so, yeah. Mhm.

**0:32:25 Thelesa Riley**: it's not like a system generated to automatically send out reminders or

**0:32:26 Nabeel Hasan**: Mhm.

**0:32:31 Thelesa Riley**: deadlines. We have to manually schedule these. So those are two different things, right? So if we have to schedule, like meaning that we have to pull up a template, we have to modify the template and then send a blast or to...

**0:32:51 Nabeel Hasan**: Yeah.

**0:32:51 Thelesa Riley**: These specific agencies.

**0:32:54 Nabeel Hasan**: You're looking at the mass one, right? You're looking at the one that Jasmit talked about at length. Remember the mass update that she was saying in the last meeting?

**0:33:01 Thelesa Riley**: Yeah, there's the mass ones and then there's

**0:33:03 Nabeel Hasan**: Yeah.

**0:33:04 Thelesa Riley**: the individual ones, right? So, so how does that this is the

**0:33:05 Nabeel Hasan**: Okay.

**0:33:09 Thelesa Riley**: functionality the same where we would have to pull?

**0:33:11 Nabeel Hasan**: No, I think it's different. So for example, if I know you guys don't like this, but I'm just showing you just for the sake of right, this one is overdue by this many days from a status perspective and then the due date. This one is saying that on the carding, right, on the notifications, right? Sorry, this is 8. Oh, this is e-mail notifications. So this one, let me give me a minute here. So this one, what we had said is that we would have,

**0:33:36 Thelesa Riley**: Mhm.

**0:33:40 Nabeel Hasan**: so in my response here, I had said that Stephanie had initially said that she would want a frequency. for the deadline approaching to be a month or two weeks prior to a deadline. And then I believe based on this meeting on the 17th, Jasmit said we want it four times a year, but the frequency is not necessarily four times. It could be ad hoc. Right? And it could be executed on their demand,

**0:34:05 Thelesa Riley**: Mhm.

**0:34:07 Nabeel Hasan**: right? Whenever they feel like it, right? So that would be ad hoc.

**0:34:09 Thelesa Riley**: The.

**0:34:11 Nabeel Hasan**: So that's why I was thinking that there's two frequencies.

**0:34:13 Thelesa Riley**: Mhm.

**0:34:14 Nabeel Hasan**: Stephanie is saying I want it to be one month, two weeks prior to the deadline, right? So if I have my, you know, if I have something here on the 25th,

**0:34:21 Thelesa Riley**: Mhm.

**0:34:21 Nabeel Hasan**: I'm going to have something here, and then I'm going to have something on the 26th of. this November, which would be a month and two weeks prior, right? But Jasmit was saying that, you know, for the mass, she was saying that that could be ad hoc. So I, I'm thinking that these somewhat conflict and it may be over sending things out to

**0:34:39 Thelesa Riley**: Mhm.

**0:34:45 Nabeel Hasan**: the. client or are you guys okay with that? Because what we did here,

**0:34:46 Thelesa Riley**: Yeah.

**0:34:49 Nabeel Hasan**: see these send you reminders? Like I don't want to click on it because

**0:34:49 Thelesa Riley**: Yeah.

**0:34:53 Nabeel Hasan**: this really messes up my outlook. But if I were to do that, and feel free, Lisa, you can click on this, it will give you those messages, right? So this will take anything that's. overdue and send out messages to the people that this is overdue for. It will do that in an electronic format. And that's why we had this e-mail and schedule a timer. And we're not sure we're going to look into this when the dev team looks at this requirement. We may be able to leverage.

**0:35:23 Thelesa Riley**: Yeah.

**0:35:25 Nabeel Hasan**: may be able to leverage the schedule logic for this function, but not sure on that. So the question was, are we creating two separate deadline approaching or overdue functions? One's more like a mass e-mail or thing that Jasmit mentioned, and the other one's the Stephanie one

**0:35:43 Thelesa Riley**: Yeah.

**0:35:44 Nabeel Hasan**: month and two weeks.

**0:35:45 Thelesa Riley**: Yeah, there are two different actions here. So the one month and two, the one month and two weeks is related to

**0:35:49 Nabeel Hasan**: Two different, OK.

**0:35:54 Thelesa Riley**: like just overdue deadlines, right? So it's the same functionality where we would hope that the system can generate it based on You know, based on what you just showed, those deadlines,

**0:36:08 Nabeel Hasan**: Yes.

**0:36:09 Thelesa Riley**: the the one that Jasmit is saying is probably current functionality, where ad hoc means like in the current state is is not auto generated by the system, it is, it's manually generated by us,

**0:36:19 Nabeel Hasan**: Mm.

**0:36:22 Thelesa Riley**: so that means that we would have to. pick a form or create a form and then and then schedule it to be sent out to X person, X people in the system. I think that's how it exists today.

**0:36:37 Nabeel Hasan**: Mhm.

**0:36:39 Thelesa Riley**: So if we wanted to inform, for example, if we wanted to inform all of these agencies, for example, which would not happen. If we wanted to inform all these agencies, it would be done through the current

**0:36:50 Nabeel Hasan**: Mhm.

**0:36:54 Thelesa Riley**: function is through one of the templates. Maybe that's the word I should be using. Templates. Pick a template and then select the

**0:37:00 Nabeel Hasan**: Okay.

**0:37:03 Thelesa Riley**: ministries or the agencies that we want the template sent to and like we update or modify this template and then send out a mass e-mail.

**0:37:15 Nabeel Hasan**: Okay, you're talking about.

**0:37:18 Thelesa Riley**: Exactly that.

**0:37:19 Nabeel Hasan**: these ones here. Okay. So, like, I haven't really used this much, but I, the way when I was speaking with some people, they were like, this may not be available for this sort of a, for this sort of requirement. So I'm clear on what you're suggesting, you're suggesting what Stephanie is saying, that that can go out via the. the scheduler sort of thing. So we'll see if that could be used.

**0:37:41 Thelesa Riley**: Yeah.

**0:37:43 Nabeel Hasan**: But then what Jasmit was saying for that mass one, this, that's brand new because she was saying that if I wanted to do a lasso of all things that are outstanding, I would have some sort of, you know, so I click on some sort of button, it would give me a grid. all the agencies that are outstanding would come up and I would have the ability to have a tick box, you know, and say, oh, for that one, I don't want to, I don't want to bother them. I don't want to bother them. So you'll just unselect the ones that you don't want. And then she said that letter that is going to go out to all the ones that are selected could be customised. So that's what I.

**0:38:16 Thelesa Riley**: Oh, yeah. So even in the first example, the step version,

**0:38:17 Nabeel Hasan**: Yeah.

**0:38:21 Thelesa Riley**: are we able to deselect people? Like say there's nuances where we don't

**0:38:24 Nabeel Hasan**: Yeah.

**0:38:27 Thelesa Riley**: want a specific ministry, we don't want that reminder to go out. Can we actually Disable it. For, like, like, again, back to the checking a box,

**0:38:39 Nabeel Hasan**: Yeah.

**0:38:41 Thelesa Riley**: unchecking a box.

**0:38:42 Nabeel Hasan**: That was here. So I looked at this being the Jasmit one in which she wanted the ad hoc whenever I want to sort of thing. So that was here.

**0:38:49 Thelesa Riley**: Yeah.

**0:38:51 Nabeel Hasan**: This stuff was everybody under the sun. Like anyone who's, like the requirement as I understood it was anyone who's outstanding, right, who's overdue by whatever days, even if it's one. would get just a generic e-mail saying, you know, these things are due,

**0:39:07 Thelesa Riley**: Mhm.

**0:39:07 Nabeel Hasan**: list of them, please action.

**0:39:09 Thelesa Riley**: Yeah, that's how it that's for ease, right? That that makes sense. Um,

**0:39:10 Nabeel Hasan**: And it would be done, yeah. Yes, yes.

**0:39:14 Thelesa Riley**: that's the the Jasmit one gets into a little bit more complexity that would

**0:39:19 Nabeel Hasan**: It is.

**0:39:19 Thelesa Riley**: that, but the thing is that it doesn't it would exist though, right? Um.

**0:39:23 Nabeel Hasan**: Yeah, yeah, we're going to do a PBI on it for sure. But then, you know, I'll just have to.

**0:39:27 Thelesa Riley**: Ho. Yeah, let's see what we let's see what you can

**0:39:30 Nabeel Hasan**: So, go ahead, yeah.

**0:39:33 Thelesa Riley**: do, because I mean the Jasmit one can be done

**0:39:33 Nabeel Hasan**: Mhm.

**0:39:36 Thelesa Riley**: outside of the system through regular e-mail, even though we don't like it. I guess a turn a workaround would be that. So also, like, you know, with some of these things here,

**0:39:46 Nabeel Hasan**: Okay.

**0:39:50 Thelesa Riley**: like I would consider, like, I think that the Stephanie part is a must have. The Jasmit part would be like more of a nice to have because like the work around is available, is easier to do that. as a workaround outside of the system, but it really depends on your, like, you know, the devs team ability to.

**0:40:13 Nabeel Hasan**: Thank you. 100%.

**0:40:16 Thelesa Riley**: timelines, right? So, I mean, if it's the more complex,

**0:40:16 Nabeel Hasan**: Yeah.

**0:40:19 Thelesa Riley**: I hear that it's going to take more time. So if something's a nice to have,

**0:40:21 Nabeel Hasan**: Yes.

**0:40:23 Thelesa Riley**: it might just have to be parks. So I think that you should just take that

**0:40:26 Nabeel Hasan**: Okay.

**0:40:28 Thelesa Riley**: back and see what's the art of the possible.

**0:40:29 Nabeel Hasan**: Perfect.

**0:40:33 Thelesa Riley**: Yeah. I know, I know.

**0:40:37 Nabeel Hasan**: Just looking here, where's Thanmay, right? Because Thanmay told me Nabeel,

**0:40:38 Thelesa Riley**: Hey.

**0:40:40 Nabeel Hasan**: are these all must-have words of priority on them? So I told her that she's not in the meeting. I think she had another one, she had a conflict. But my point was that I think once all of this is done, which we're getting close to, I think there will be that conversation of, you know, I think when she has a high level... idea of what's the art of the possible, she will be coming back to the group to say, you know, if we're looking at everything,

**0:41:05 Thelesa Riley**: Amazing, yeah.

**0:41:05 Nabeel Hasan**: then this is the date. Yeah, yeah, yeah. And I'm not delving into that.

**0:41:08 Thelesa Riley**: Yeah, for sure.

**0:41:10 Nabeel Hasan**: She can talk to you about that. Yeah. Okay, so this one, what is this? Reminder, timing, first response, deadline, and feedback. Example is 14 is when I was. I didn't quite understand this. This is net new,

**0:41:32 Thelesa Riley**: Oh, okay.

**0:41:33 Nabeel Hasan**: so I'm not really following what is being asked all here.

**0:41:36 Thelesa Riley**: Yeah, that's, yeah, those ones are marked in red as net new. Those are based on discussion. So there was a gap here, like in the requirements. And then we've had further conversations,

**0:41:46 Nabeel Hasan**: Mhm, mhm.

**0:41:48 Thelesa Riley**: right? So I just added those in. But that's, I think that's part,

**0:41:49 Nabeel Hasan**: Okay, yeah.

**0:41:52 Thelesa Riley**: that's more of a functionality behavioural piece, right? how the system actually generates it. Like, what's the time that the dates associated with those, like... the what the system will do next. So as far as like the deadlines, what is the deadline?

**0:42:14 Nabeel Hasan**: Yeah, this is I believe on the minutes side,

**0:42:14 Thelesa Riley**: In the interval.

**0:42:16 Nabeel Hasan**: right? I'm assuming this is only for minutes

**0:42:16 Thelesa Riley**: Yeah.

**0:42:18 Nabeel Hasan**: only, from a ministry perspective, that you would want AGB to kind of keep ministries on their toes so that if, for example, a minute has been sent out to, let's say, MTO, and MTO has not responded within 14 days, then that would be that you're delinquent and something would be sent out. If it's, if it's. And then let's say if they're approaching their 30-day deadline and they still haven't responded, then there would be another sort of thing. So it's only two elements. One is we've sent out a minute on, let's say, the 3rd of December. And 3rd of December, so it's here, so we're just going to add, let's say, 7 and 7. So that's 7 and 14. So let's say by the 18th, if they haven't touched it, then we're going to have a reminder saying that, you know, it's been two weeks, 14 calendar days,

**0:43:02 Thelesa Riley**: Mhm.

**0:43:06 Nabeel Hasan**: and you haven't responded to this, please action.

**0:43:08 Thelesa Riley**: Mhm.

**0:43:10 Nabeel Hasan**: And then let's say the 30th, let's say this is the 31st, So probably, you know, whatever that would be, was it second? So by the 2nd, we would say that you have a December 31st deadline, you haven't really actioned anything, you need to, you need to, you know, get on this. So those are the only two timelines that, as I understand this requirement, you're suggesting that the system would have rules that they would send out. Notes to the ministry.

**0:43:40 Thelesa Riley**: Correct.

**0:43:41 Nabeel Hasan**: Okay, for unanswered TBS feedback, right? So, and this would be for all of these phases. Where'd it go? Where's the other one? The playground here, right? So, if AGB says, you know, it's insufficient,

**0:43:55 Thelesa Riley**: Correct.

**0:43:56 Nabeel Hasan**: you know, we're looking at the same, you know, 14 days, you haven't responded. There is no deadline here, is it? When you're putting an insufficient update, I believe. You just send it out as insufficient.

**0:44:08 Thelesa Riley**: No.

**0:44:09 Nabeel Hasan**: Yeah, so.

**0:44:09 Thelesa Riley**: Yeah, still six with the original deadline.

**0:44:13 Nabeel Hasan**: Okay, okay, okay. Okay, so I think we're very close to the end on this. Sohel. So I'm just going to add here. This is...

**0:44:25 Thelesa Riley**: So yes, it's kind of similar. It is similar, but different. Yeah.

**0:44:27 Nabeel Hasan**: Yeah. Yeah. But new reminder logic.

**0:44:38 Thelesa Riley**: But again, I would consider this, yeah.

**0:44:38 Nabeel Hasan**: sent to ministry is required. Yeah.

**0:44:42 Thelesa Riley**: Yeah, everything we listed as must have just, yeah. I would consider this a nice to have, too.

**0:44:51 Nabeel Hasan**: Oh, really? Okay, yeah, yeah.

**0:44:52 Thelesa Riley**: I would say so. Like, I mean, there's some, like, there's a, I guess a fine line in the sand where, you know, the agency or the ministry needs to take responsibility of their deadlines, right?

**0:45:03 Cameron Viegas**: The.

**0:45:05 Thelesa Riley**: They know the deadlines when they go in. So, but the thing is,

**0:45:06 Nabeel Hasan**: Mhm.

**0:45:08 Cameron Viegas**: Gurr.

**0:45:09 Thelesa Riley**: just in saying that the logic should already be there from 8.4.

**0:45:14 Nabeel Hasan**: Correct, yeah.

**0:45:14 Thelesa Riley**: So if you're building 8.4, this should not take long because it's just using different time intervals.

**0:45:22 Nabeel Hasan**: Yeah.

**0:45:22 Cameron Viegas**: Sorry, could I just interject quickly? I don't know if some of these items being marked as nice to have are, if that's reflective of Jasmit or staff's opinion or even our own, maybe we could come back with some of

**0:45:36 Thelesa Riley**: Yeah.

**0:45:36 Cameron Viegas**: those items. I just, because I feel like a broader discussion should happen on our end before we. make that determination because I think part of the issue is that with the building of the modules, we're trying to kind of automate or have everything be in here rather than separate of the module. But yeah, maybe it's just something we can come back with just to confirm.

**0:46:00 Thelesa Riley**: Yeah, for sure, Ken. I think, yeah, we're just talking internally here

**0:46:00 Nabeel Hasan**: For sure. Yeah.

**0:46:04 Thelesa Riley**: amongst ourselves. Like everything that's that I'm saying or

**0:46:04 Nabeel Hasan**: 100%, yeah.

**0:46:07 Thelesa Riley**: the opinion of IT right now is like nice to have. Like everything is everything on this is listed as must have. So they're going to take all of this back and see what's the art of the possible

**0:46:15 Nabeel Hasan**: Yeah.

**0:46:18 Thelesa Riley**: within our timeline. We're trying to. do as much as possible by the end of this fiscal.

**0:46:22 Nabeel Hasan**: Mhm.

**0:46:23 Thelesa Riley**: So that's where that's where we're coming from, where we say nice to have,

**0:46:25 Cameron Viegas**: And that's fair, yeah.

**0:46:28 Thelesa Riley**: because we're not going to meet our deadline if we use if like realistically, if everything on here is a must have, we won't meet our deadline of end of

**0:46:33 Nabeel Hasan**: Yeah.

**0:46:37 Thelesa Riley**: fiscal if we do all of these things, right? So We will have a further conversation, obviously, about what can we actually take out? What do we need need, right? So a lot of the functionality that you see in green in column N, like versus yes, functionally functionality is defined. Those are like, those are like,

**0:46:53 Nabeel Hasan**: Yeah. Mhm.

**0:46:57 Thelesa Riley**: those are going to happen.

**0:46:59 Nabeel Hasan**: Yeah.

**0:46:59 Thelesa Riley**: For like the yellow pieces are where we're getting into the grey area, if that makes sense. These are just internal.

**0:47:05 Nabeel Hasan**: Mhm. Yeah, yeah.

**0:47:08 Cameron Viegas**: Yeah, fair enough.

**0:47:08 Thelesa Riley**: So yeah, yeah, feel free to like, I didn't even know you were still on the call. I was like, oh, where's AGU? So yeah, feel free to like, this is our time here to like kind of banter as a team and talk through this. So definitely you're a user, right? So your input would be valuable as we go.

**0:47:25 Nabeel Hasan**: Absolutely. Absolutely, absolutely. So the next one, and we're very much near the end. I'm just being cognizant of the time here that we're over 20 minutes,

**0:47:34 Thelesa Riley**: Yeah.

**0:47:36 Nabeel Hasan**: but I really appreciate you being on the call. So this one is very easy peasy. You're saying it's CSV, but we want it to be the XLSX, you know, the format of Excel. We can easily... put that as a requirement, so that's not a problem at all. This one was actual file type instead of records. This is also net new, right? So, so, so this is looking at what, which, which, what's the...

**0:48:03 Thelesa Riley**: It was a heading dashboard.

**0:48:04 Nabeel Hasan**: This is the this is the dashboard reporting export,

**0:48:07 Thelesa Riley**: No, OK.

**0:48:07 Nabeel Hasan**: but I don't know if this is really export is where to go. Sorry.

**0:48:13 Thelesa Riley**: Thanks.

**0:48:13 Nabeel Hasan**: Shekh. Yeah, it's this one, number 103. So if you're going to export, you want the file type and set of records included, that's just generic. Why is that a separate requirement though? I'm not really... Clear on that. Right, so...

**0:48:35 Thelesa Riley**: I think because of after the, that's probably, that's the same as what we just talked about earlier. I think the one prior to this, I think it's the same. Screenshot this is. Yeah, that we, yeah, definitely in Excel. So maybe you can just ignore this one. Was the one that we did prior, was it still in this? in this heading, dashboard.

**0:49:00 Nabeel Hasan**: Uh, this one, yes, yes, this is, this is.

**0:49:01 Thelesa Riley**: It might have been in a different heading. Okay. Yes, it's the same thing.

**0:49:07 Nabeel Hasan**: Okay, okay. As long as it's not looking for something that new, right? Because usually the downloaded contents are defined filtered, because we're going to look at this anyway, right? I think your Excel, we're going to have a bit more than what

**0:49:17 Thelesa Riley**: Yeah.

**0:49:21 Nabeel Hasan**: you've given us. Yours is really bare bones. That won't really work. So. I'll just say IT to work on their own version of the Excel Excel template to be used, right?

**0:49:40 Thelesa Riley**: Yeah, I don't recall, I don't remember when doing this, if I put in that, or I might, there might be a note on there somewhere, a partial note saying like, like we're specific here to the dashboard. Like we keep talking about dashboard and export,

**0:49:54 Nabeel Hasan**: Yes, yes, yes, yes.

**0:49:55 Thelesa Riley**: but like basically in our internal discussions, pretty much every view we want. It to be. exportable. Is that a word?

**0:50:06 Nabeel Hasan**: Yeah, yeah, so, so this is your export, right? This is like whatever we saw in in this.

**0:50:10 Thelesa Riley**: Yeah.

**0:50:13 Nabeel Hasan**: Whatever we saw in this screen right here, okay? Sorry, in this screen right here,

**0:50:15 Thelesa Riley**: Yeah.

**0:50:17 Nabeel Hasan**: like when I'm doing 11, I'm seeing all of these, right?

**0:50:19 Thelesa Riley**: Mhm.

**0:50:20 Nabeel Hasan**: So if you were to go here, you'll see that these are count 11. And it's just giving you that view, whatever you're seeing. They're not hyperlinks, because that's not what we understood in the Excel.

**0:50:32 Thelesa Riley**: That's right. Yeah.

**0:50:38 Nabeel Hasan**: are overdue, how many of them are there? Like, so this is concatenating, you've got two under this, you've got one under this, and who's action, who's on point? And then, you know, where is it?

**0:50:47 Thelesa Riley**: Okay.

**0:50:50 Nabeel Hasan**: So this is, I thought that if we go back to the Excel, that we were fine here. That's why I wasn't really clear what really is being asked for in number 9.8.

**0:50:59 Thelesa Riley**: Okay, so let's just start with that. So, but it doesn't talk about the report back

**0:51:00 Nabeel Hasan**: Yeah.

**0:51:05 Thelesa Riley**: piece too. So that's export is just one area, right? Like, so we remember the two screens.

**0:51:09 Nabeel Hasan**: Yeah.

**0:51:13 Thelesa Riley**: So we have the minutes screen, we have the dashboard. What about report back? So that's why, that's why I'm,

**0:51:17 Nabeel Hasan**: Okay.

**0:51:19 Thelesa Riley**: when we were talking about the Excel, we weren't talking about the full sum. We've been focused on just like the dashboard in minutes, but what about the report back screen?

**0:51:30 Nabeel Hasan**: The report back screen. Sorry, where is that over here? The report back.

**0:51:33 Thelesa Riley**: Like. report. I, that's what I'm saying. I think it might be further down.

**0:51:38 Nabeel Hasan**: Further down.

**0:51:38 Thelesa Riley**: I think there's a couple times where I've highlighted about this Excel feature. I don't think we have the full same amount of that we want exported. I think what you just showed is a snapshot of part, like part of what we want exported, but I think there's more.

**0:51:53 Nabeel Hasan**: Mhm. Okay.

**0:51:56 Thelesa Riley**: Yeah.

**0:51:57 Nabeel Hasan**: And that's why you've added 9.7, 9.8.

**0:52:01 Thelesa Riley**: Yes.

**0:52:01 Nabeel Hasan**: From drill down, okay. Okay, okay, I'm just gonna absorb this a bit more. I'm not, so see, you've got a new requirement, but you're saying like over here, see, drill down from a non-zero count. What's? On your account, so, and you're saying that this is already there in our integrated mockup, or?

**0:52:29 Thelesa Riley**: Yeah, I think you, I think you walked us through this.

**0:52:31 Nabeel Hasan**: Yeah. Yeah, because I thought this has been here,

**0:52:33 Thelesa Riley**: Open a minute that. Yeah, that's why, that's not even, yeah, that's not even,

**0:52:35 Nabeel Hasan**: right? So you have a minute. Yeah. Yeah. Agenda.

**0:52:39 Thelesa Riley**: that's not even a thing that we need to talk about. It's already,

**0:52:42 Nabeel Hasan**: Okay, okay. Okay, okay, so we're good there. And then on this one,

**0:52:44 Thelesa Riley**: that one's closed, right? Yeah. Yeah.

**0:52:50 Nabeel Hasan**: Drew down actual file type and set of records file type, so file type, yeah, you just say make it see, make it Excel, no problem there, yeah, that's easy,

**0:52:58 Thelesa Riley**: Yeah. Yeah.

**0:52:59 Nabeel Hasan**: and you've already mentioned that, so to me this is a dupe of the one that we already had above, downloaded contents.

**0:53:05 Thelesa Riley**: Yeah, and I, yeah, your comments right, but I think maybe your comment in O should be about. I, I don't know how.

**0:53:14 Nabeel Hasan**: See, 9.5 is here. This is the one about the CSV. That's what I thought that this was about. That's why I kind of went down and said,

**0:53:20 Thelesa Riley**: Yeah, okay.

**0:53:21 Nabeel Hasan**: is this 9.5? If it is, we're good. Just duplicate.

**0:53:24 Thelesa Riley**: Okay.

**0:53:26 Nabeel Hasan**: I'll just say yes. duplicate of 9.5. So we're done there. And this stuff is outstanding, and I think we're at the end. Perfect. We got through the largest part, actually, today, in about close to an hour.

**0:53:45 Thelesa Riley**: Okay, I think I think the only thing that's

**0:53:47 Nabeel Hasan**: Yeah.

**0:53:48 Thelesa Riley**: still kind of like I think shaky is that export thing.

**0:53:53 Nabeel Hasan**: We haven't discussed it, right, Thelesa? We don't have requirements that much from

**0:53:55 Thelesa Riley**: Yeah, okay, good. Okay.

**0:53:58 Nabeel Hasan**: you guys. You've given us a concept. So what I would suggest there is that we have a concept, like similar to what we've done in outstanding and agency background and remuneration. We've done scoping. Those are not requirements. We've given a high level understanding of what. that the client needs, and then we're using that to go back to

**0:54:14 Thelesa Riley**: Yeah.

**0:54:17 Nabeel Hasan**: Jim and the project manager, Thanmay, to give them that, okay, this will probably take this much time on requirements and on dev and on testing and regression and all of that, and all of that would be baked in a plan, and they'll come back to you with some sort of date. and what is the, as you call it, the art of the possible. The requirements would be like, I guess, when we would start asking questions that are a bit more detailed, and those would be all in a PBI sort of state.

**0:54:47 Thelesa Riley**: Okay, so speaking of PBI state, how was our readiness now? Like,

**0:54:48 Nabeel Hasan**: Yeah. Yeah.

**0:54:52 Thelesa Riley**: so now that we've pretty much gone through these documents, like what's the next steps here? Are we moving? Yeah.

**0:54:59 Nabeel Hasan**: The next steps, yeah, so I have to come up with high level PBIs. In some cases you've given us direction, so in those cases I have to, but PBIs I haven't really been able to do a lot of because week to week I've just been prepping for meetings with you guys, right?

**0:55:14 Thelesa Riley**: Yeah.

**0:55:14 Nabeel Hasan**: So I didn't get much time to put pen to paper and... you know, have those PBIs built. But now that we are mostly done,

**0:55:20 Thelesa Riley**: Mmh.

**0:55:22 Nabeel Hasan**: and I think this requirement for on having a design, you know, just to come up with something that may help, or we're going to come up with something like an Excel that we believe that may help on that historical design. what we believe, and we're going to show that to you. And then that would just be, this is the screen, this is the data set that you will need to input your data, right? Ministry by ministry, minute by minute. And then we'll just see, you can let us know, does this work, does this not work, what is it missing? So We're going to use a bit of like a proof of concept sort of thing for that historical upload thing.

**0:56:03 Thelesa Riley**: Okay, perfect. So I guess we'll wait for your,

**0:56:04 Nabeel Hasan**: Yeah.

**0:56:06 Thelesa Riley**: I guess this will also feed into the Monday update with Drew, right? So I guess you and Dan May are going to go back and have a conversation about this and kind of break down where we're at. Like we finished this Scoping, we are.

**0:56:22 Nabeel Hasan**: Yes, I would say yes, we have the mandate review requirements are in a good state, right? You have given us feedback. There's a few items here and there that could be tweaked later on, but not a problem. The outstanding items you have asked us that we would need to come up with a view. And for that, we have Reagan Weston starting next Monday, in which he can, I have to kind of onboard him and have him design something for you for the outstanding, for the AGB view and for the AGB view and the ministry view. Then we have the agency remuneration and the agency background, right? And for that, we have a high level understanding that we did, was it Tuesday for that meeting or was it last week? I can't remember. Too many meetings.

**0:57:06 Thelesa Riley**: Yep. Yeah, you should receive something from me tomorrow, or I guess tomorrow before end of day or max on Monday regarding like the breakdown of like how in the weeds we want to get or not. And then the financial module,

**0:57:22 Nabeel Hasan**: Mhm, mhm.

**0:57:24 Thelesa Riley**: I think that's the other piece, right? So

**0:57:28 Nabeel Hasan**: Yeah.

**0:57:28 Thelesa Riley**: Later on, I guess you'll see, I'll copy like the broader team about those title headings.

**0:57:35 Nabeel Hasan**: Yeah, I'm kind of...

**0:57:35 Thelesa Riley**: Or is it or should I just send to Muhammad?

**0:57:38 Nabeel Hasan**: Mohammed is the guy for for for what's the other thing called this this financial, because I I just told him I I can't focus

**0:57:44 Thelesa Riley**: Yeah.

**0:57:45 Nabeel Hasan**: on financial, I have to focus on my my my other streams

**0:57:47 Thelesa Riley**: Yeah.

**0:57:49 Nabeel Hasan**: there, you know, I yeah, so so Mohammed's gonna hopefully kind of you know take it down the finish line, the the PBI's, I think he's mostly there. I think he was mentioning in the scrum this morning that there's just a few things here and there that he needs to get clarity on and then he'll be done,

**0:58:04 Thelesa Riley**: Yeah. Excellent.

**0:58:07 Nabeel Hasan**: right? So once the PBIs are done, then the work would be in the dev side of things.

**0:58:12 Thelesa Riley**: Okay, perfect. Excellent.

**0:58:13 Nabeel Hasan**: Yeah, yeah, so we're in a good state.

**0:58:16 Thelesa Riley**: You can.

**0:58:17 Nabeel Hasan**: Yeah.

**0:58:19 Thelesa Riley**: Right, so...

**0:58:19 Nabeel Hasan**: Okay, folks, so we're one hour and one minute. Thank you very much for playing along. I appreciate it.

**0:58:23 Thelesa Riley**: Yeah. Thank you.

**0:58:26 Nabeel Hasan**: And you know, we will catch up next Monday then.

**0:58:29 Thelesa Riley**: Sounds great. Thanks A lot.

**0:58:30 Nabeel Hasan**: Okay, thank you. Bye-bye.

**0:58:32 Thelesa Riley**: Bye.
