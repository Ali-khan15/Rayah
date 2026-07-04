import { BookOpen } from 'lucide-react'
import { getUserTimezone, getLocalDate } from '@/lib/timezone'

const VERSES = [
  { arabic: 'إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا', translation: 'Indeed, Allah only intends to remove from you, O People of the House, all impurity and to purify you completely.', reference: 'Surah Al-Ahzab · 33:33' },
  { arabic: 'قُل لَّا أَسْأَلُكُمْ عَلَيْهِ أَجْرًا إِلَّا الْمَوَدَّةَ فِي الْقُرْبَىٰ', translation: 'Say: I do not ask of you any reward for it except love for my near relatives.', reference: 'Surah Ash-Shura · 42:23' },
  { arabic: 'وَنُرِيدُ أَن نَّمُنَّ عَلَى الَّذِينَ اسْتُضْعِفُوا فِي الْأَرْضِ وَنَجْعَلَهُمْ أَئِمَّةً وَنَجْعَلَهُمُ الْوَارِثِينَ', translation: 'And We wanted to confer favor upon those who were oppressed in the land and make them leaders and make them inheritors.', reference: 'Surah Al-Qasas · 28:5' },
  { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ', translation: 'O you who have believed, fear Allah and be with the truthful.', reference: 'Surah At-Tawbah · 9:119' },
  { arabic: 'وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ عِندَ رَبِّهِمْ يُرْزَقُونَ', translation: 'Never think of those killed in the cause of Allah as dead. Rather, they are alive with their Lord, receiving provision.', reference: 'Surah Ali \'Imran · 3:169' },
  { arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', translation: 'Verily, in the remembrance of Allah do hearts find rest.', reference: 'Surah Ar-Ra\'d · 13:28' },
  { arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', translation: 'Indeed, Allah is with the patient.', reference: 'Surah Al-Baqarah · 2:153' },
  { arabic: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا', translation: 'And hold firmly to the rope of Allah all together and do not become divided.', reference: 'Surah Ali \'Imran · 3:103' },
  { arabic: 'إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ', translation: 'Indeed, Allah orders justice and good conduct and giving to relatives.', reference: 'Surah An-Nahl · 16:90' },
  { arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۞ إِنَّ مَعَ الْعُسْرِ يُسْرًا', translation: 'For indeed, with hardship will be ease. Indeed, with hardship will be ease.', reference: 'Surah Ash-Sharh · 94:5-6' },
  { arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', translation: 'And whoever relies upon Allah — then He is sufficient for him.', reference: 'Surah At-Talaq · 65:3' },
  { arabic: 'إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ', translation: 'Indeed, the most noble of you in the sight of Allah is the most righteous of you.', reference: 'Surah Al-Hujurat · 49:13' },
  { arabic: 'وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ', translation: 'And above every possessor of knowledge is one more knowing.', reference: 'Surah Yusuf · 12:76' },
  { arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', translation: 'Our Lord, give us in this world good and in the Hereafter good and protect us from the punishment of the Fire.', reference: 'Surah Al-Baqarah · 2:201' },
  { arabic: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ', translation: 'And your Lord is going to give you, and you will be satisfied.', reference: 'Surah Ad-Duha · 93:5' },
  { arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', translation: 'Sufficient for us is Allah, and He is the best Disposer of affairs.', reference: 'Surah Ali \'Imran · 3:173' },
  { arabic: 'إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ', translation: 'Indeed, Allah does not allow to be lost the reward of those who do good.', reference: 'Surah At-Tawbah · 9:120' },
  { arabic: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ', translation: 'Do not despair of the mercy of Allah. Indeed, no one despairs of Allah\'s mercy except the disbelieving people.', reference: 'Surah Yusuf · 12:87' },
  { arabic: 'إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ', translation: 'Indeed, Allah is Forgiving and Merciful.', reference: 'Surah Al-Baqarah · 2:173' },
  { arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ', translation: 'And when My servants ask you about Me — indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.', reference: 'Surah Al-Baqarah · 2:186' },
  { arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', translation: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence.', reference: 'Surah Al-Baqarah · 2:255' },
  { arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا', translation: 'Allah does not burden a soul beyond that it can bear.', reference: 'Surah Al-Baqarah · 2:286' },
  { arabic: 'شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ', translation: 'Allah witnesses that there is no deity except Him, and the angels, and those of knowledge.', reference: 'Surah Ali \'Imran · 3:18' },
  { arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً', translation: 'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy.', reference: 'Surah Ali \'Imran · 3:8' },
  { arabic: 'وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ', translation: 'And what is the worldly life except the enjoyment of delusion.', reference: 'Surah Ali \'Imran · 3:185' },
  { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ', translation: 'O you who have believed, persevere and endure and remain stationed and fear Allah that you may be successful.', reference: 'Surah Ali \'Imran · 3:200' },
  { arabic: 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ', translation: 'The believers are but brothers.', reference: 'Surah Al-Hujurat · 49:10' },
  { arabic: 'وَقُولُوا لِلنَّاسِ حُسْنًا', translation: 'And speak to people good words.', reference: 'Surah Al-Baqarah · 2:83' },
  { arabic: 'مَّن ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً', translation: 'Who is it that would loan Allah a goodly loan so He may multiply it for him many times over?', reference: 'Surah Al-Baqarah · 2:245' },
  { arabic: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ', translation: 'And establish prayer and give zakah and bow with those who bow in worship.', reference: 'Surah Al-Baqarah · 2:43' },
  { arabic: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ', translation: 'Indeed, prayer prohibits immorality and wrongdoing.', reference: 'Surah Al-Ankabut · 29:45' },
  { arabic: 'وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ', translation: 'And seek help through patience and prayer, and indeed it is difficult except for the humbly submissive to Allah.', reference: 'Surah Al-Baqarah · 2:45' },
  { arabic: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ', translation: 'And We will surely test you with something of fear and hunger and a loss of wealth, lives, and fruits — but give good tidings to the patient.', reference: 'Surah Al-Baqarah · 2:155' },
  { arabic: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', translation: 'Indeed, we belong to Allah, and indeed to Him we will return.', reference: 'Surah Al-Baqarah · 2:156' },
  { arabic: 'وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا', translation: 'And if you should count the favors of Allah, you could not enumerate them.', reference: 'Surah An-Nahl · 16:18' },
  { arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', translation: 'If you are grateful, I will surely increase you in favor.', reference: 'Surah Ibrahim · 14:7' },
  { arabic: 'وَمَا أُوتِيتُم مِّن شَيْءٍ فَمَتَاعُ الْحَيَاةِ الدُّنْيَا وَزِينَتُهَا ۚ وَمَا عِندَ اللَّهِ خَيْرٌ وَأَبْقَىٰ', translation: 'And whatever you have been given of things — it is the enjoyment of worldly life, but what is with Allah is better and more lasting.', reference: 'Surah Al-Qasas · 28:60' },
  { arabic: 'هُوَ الَّذِي أَرْسَلَ رَسُولَهُ بِالْهُدَىٰ وَدِينِ الْحَقِّ', translation: 'It is He who sent His Messenger with guidance and the religion of truth.', reference: 'Surah At-Tawbah · 9:33' },
  { arabic: 'إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ', translation: 'Indeed, the religion in the sight of Allah is Islam.', reference: 'Surah Ali \'Imran · 3:19' },
  { arabic: 'يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ', translation: 'Allah intends for you ease and does not intend for you hardship.', reference: 'Surah Al-Baqarah · 2:185' },
  { arabic: 'وَلَذِكْرُ اللَّهِ أَكْبَرُ', translation: 'And the remembrance of Allah is greater.', reference: 'Surah Al-Ankabut · 29:45' },
  { arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', translation: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.', reference: 'Surah Al-Baqarah · 2:152' },
  { arabic: 'وَلَا تَقُولَنَّ لِشَيْءٍ إِنِّي فَاعِلٌ ذَٰلِكَ غَدًا إِلَّا أَن يَشَاءَ اللَّهُ', translation: 'And never say of anything, "Indeed, I will do that tomorrow," except when adding, "If Allah wills."', reference: 'Surah Al-Kahf · 18:23-24' },
  { arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا', translation: 'And say: My Lord, increase me in knowledge.', reference: 'Surah Ta-Ha · 20:114' },
  { arabic: 'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ', translation: 'Only those fear Allah, from among His servants, who have knowledge.', reference: 'Surah Fatir · 35:28' },
  { arabic: 'قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ', translation: 'Say: Are those who know equal to those who do not know?', reference: 'Surah Az-Zumar · 39:9' },
  { arabic: 'وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا', translation: 'And mankind have not been given of knowledge except a little.', reference: 'Surah Al-Isra · 17:85' },
  { arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', translation: 'My Lord, expand for me my breast and ease for me my task.', reference: 'Surah Ta-Ha · 20:25-26' },
  { arabic: 'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ', translation: 'Indeed, Allah will not change the condition of a people until they change what is in themselves.', reference: 'Surah Ar-Ra\'d · 13:11' },
  { arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ', translation: 'And He is with you wherever you are.', reference: 'Surah Al-Hadid · 57:4' },
  { arabic: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ', translation: 'And We are closer to him than his jugular vein.', reference: 'Surah Qaf · 50:16' },
  { arabic: 'وَإِن تَصْبِرُوا وَتَتَّقُوا فَإِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ', translation: 'But if you are patient and fear Allah — indeed, that is of the matters requiring determination.', reference: 'Surah Ali \'Imran · 3:186' },
  { arabic: 'إِنَّ اللَّهَ يُحِبُّ الْمُتَّقِينَ', translation: 'Indeed, Allah loves the righteous.', reference: 'Surah At-Tawbah · 9:4' },
  { arabic: 'إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ', translation: 'Indeed, Allah loves the doers of good.', reference: 'Surah Al-Baqarah · 2:195' },
  { arabic: 'إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ', translation: 'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.', reference: 'Surah Al-Baqarah · 2:222' },
  { arabic: 'وَتُوبُوا إِلَى اللَّهِ جَمِيعًا أَيُّهَ الْمُؤْمِنُونَ لَعَلَّكُمْ تُفْلِحُونَ', translation: 'And turn to Allah in repentance, all of you, O believers, that you might succeed.', reference: 'Surah An-Nur · 24:31' },
  { arabic: 'وَلَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا', translation: 'Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.', reference: 'Surah Az-Zumar · 39:53' },
  { arabic: 'وَبَشِّرِ الْمُؤْمِنِينَ بِأَنَّ لَهُم مِّنَ اللَّهِ فَضْلًا كَبِيرًا', translation: 'And give good tidings to the believers that they will have from Allah great bounty.', reference: 'Surah Al-Ahzab · 33:47' },
  { arabic: 'الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ طُوبَىٰ لَهُمْ وَحُسْنُ مَآبٍ', translation: 'Those who believed and did righteous deeds — blessedness is for them and a beautiful place of return.', reference: 'Surah Ar-Ra\'d · 13:29' },
  { arabic: 'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا', translation: 'And those who strive for Us — We will surely guide them to Our ways.', reference: 'Surah Al-Ankabut · 29:69' },
  { arabic: 'فَأَمَّا مَن أَعْطَىٰ وَاتَّقَىٰ وَصَدَّقَ بِالْحُسْنَىٰ فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ', translation: 'As for he who gives and fears Allah and believes in the best reward — We will ease him toward ease.', reference: 'Surah Al-Layl · 92:5-7' },
  { arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', translation: 'Indeed, with hardship comes ease.', reference: 'Surah Ash-Sharh · 94:6' },
  { arabic: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ', translation: 'But perhaps you hate a thing and it is good for you.', reference: 'Surah Al-Baqarah · 2:216' },
  { arabic: 'وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ', translation: 'And He will provide for him from where he does not expect.', reference: 'Surah At-Talaq · 65:3' },
  { arabic: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا', translation: 'And there is no creature on earth but that upon Allah is its provision.', reference: 'Surah Hud · 11:6' },
  { arabic: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', translation: 'My Lord, indeed I am, for whatever good You would send down to me, in need.', reference: 'Surah Al-Qasas · 28:24' },
  { arabic: 'يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ', translation: 'O mankind, what has deceived you concerning your Lord, the Generous.', reference: 'Surah Al-Infitar · 82:6' },
  { arabic: 'سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ', translation: 'Whatever is in the heavens and earth exalts Allah, and He is the Exalted in Might, the Wise.', reference: 'Surah Al-Hadid · 57:1' },
  { arabic: 'هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ', translation: 'He is the First and the Last, the Manifest and the Hidden.', reference: 'Surah Al-Hadid · 57:3' },
  { arabic: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ', translation: 'Allah is the Light of the heavens and the earth.', reference: 'Surah An-Nur · 24:35' },
  { arabic: 'وَهُوَ الْغَفُورُ الْوَدُودُ', translation: 'And He is the Forgiving, the Affectionate.', reference: 'Surah Al-Buruj · 85:14' },
  { arabic: 'إِنَّ رَبَّكَ لَبِالْمِرْصَادِ', translation: 'Indeed, your Lord is in observation.', reference: 'Surah Al-Fajr · 89:14' },
  { arabic: 'وَأَنَّ إِلَىٰ رَبِّكَ الْمُنتَهَىٰ', translation: 'And that to your Lord is the finality.', reference: 'Surah An-Najm · 53:42' },
  { arabic: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ', translation: 'Every soul will taste death.', reference: 'Surah Ali \'Imran · 3:185' },
  { arabic: 'يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً', translation: 'O reassured soul, return to your Lord, well-pleased and pleasing to Him.', reference: 'Surah Al-Fajr · 89:27-28' },
  { arabic: 'وَالْعَصْرِ ۞ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۞ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ', translation: 'By time, indeed, mankind is in loss — except for those who have believed and done righteous deeds.', reference: 'Surah Al-Asr · 103:1-3' },
  { arabic: 'إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ', translation: 'Indeed, those who say "Our Lord is Allah" and then remain firm — the angels will descend upon them.', reference: 'Surah Fussilat · 41:30' },
  { arabic: 'وَلَمَن صَبَرَ وَغَفَرَ إِنَّ ذَٰلِكَ لَمِنْ عَزْمِ الْأُمُورِ', translation: 'And whoever is patient and forgives — indeed, that is of the matters requiring determination.', reference: 'Surah Ash-Shura · 42:43' },
  { arabic: 'وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ', translation: 'And do good as Allah has done good to you.', reference: 'Surah Al-Qasas · 28:77' },
  { arabic: 'وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا', translation: 'And do not forget your share of the world.', reference: 'Surah Al-Qasas · 28:77' },
  { arabic: 'إِنَّ الْأَبْرَارَ لَفِي نَعِيمٍ', translation: 'Indeed, the righteous will be in pleasure.', reference: 'Surah Al-Infitar · 82:13' },
  { arabic: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ', translation: 'And cooperate in righteousness and piety, but do not cooperate in sin and aggression.', reference: 'Surah Al-Ma\'idah · 5:2' },
  { arabic: 'وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ', translation: 'And say: Do as you will, for Allah will see your deeds, and so will His Messenger and the believers.', reference: 'Surah At-Tawbah · 9:105' },
  { arabic: 'وَأَوْفُوا بِالْعَهْدِ ۖ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا', translation: 'And fulfill the covenant. Indeed, the covenant is ever inquired about.', reference: 'Surah Al-Isra · 17:34' },
  { arabic: 'إِنَّ اللَّهَ يُحِبُّ الَّذِينَ يُقَاتِلُونَ فِي سَبِيلِهِ صَفًّا كَأَنَّهُم بُنْيَانٌ مَّرْصُوصٌ', translation: 'Indeed, Allah loves those who fight in His cause in a row as though they are a single structure joined firmly.', reference: 'Surah As-Saf · 61:4' },
  { arabic: 'وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ', translation: 'And remind, for indeed reminding benefits the believers.', reference: 'Surah Adh-Dhariyat · 51:55' },
  { arabic: 'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ', translation: 'Indeed, Allah confers blessing upon the Prophet, and His angels bless him as well.', reference: 'Surah Al-Ahzab · 33:56' },
  { arabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ', translation: 'And We have not sent you except as a mercy to the worlds.', reference: 'Surah Al-Anbiya · 21:107' },
  { arabic: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ', translation: 'And indeed, you are of a great moral character.', reference: 'Surah Al-Qalam · 68:4' },
  { arabic: 'لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ', translation: 'There has certainly been for you in the Messenger of Allah an excellent pattern of conduct.', reference: 'Surah Al-Ahzab · 33:21' },
  { arabic: 'وَأَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنكُمْ', translation: 'Obey Allah and obey the Messenger and those in authority among you.', reference: 'Surah An-Nisa · 4:59' },
  { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَخُونُوا اللَّهَ وَالرَّسُولَ وَتَخُونُوا أَمَانَاتِكُمْ', translation: 'O you who have believed, do not betray Allah and the Messenger or betray your trusts.', reference: 'Surah Al-Anfal · 8:27' },
  { arabic: 'وَمَن يُطِعِ اللَّهَ وَالرَّسُولَ فَأُولَٰئِكَ مَعَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم', translation: 'And whoever obeys Allah and the Messenger — those will be with the ones upon whom Allah has bestowed favor.', reference: 'Surah An-Nisa · 4:69' },
  { arabic: 'وَمَن يَتَّخِذِ اللَّهَ وَرَسُولَهُ وَالَّذِينَ آمَنُوا أَوْلِيَاءَ فَإِنَّ حِزْبَ اللَّهِ هُمُ الْغَالِبُونَ', translation: 'And whoever takes Allah and His Messenger and those who have believed as allies — indeed, the party of Allah, they will be the predominant.', reference: 'Surah Al-Ma\'idah · 5:56' },
  { arabic: 'إِنَّمَا وَلِيُّكُمُ اللَّهُ وَرَسُولُهُ وَالَّذِينَ آمَنُوا', translation: 'Your ally is none but Allah and His Messenger and those who have believed.', reference: 'Surah Al-Ma\'idah · 5:55' },
  { arabic: 'يَوْمَ لَا يَنفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ', translation: 'The Day when there will not benefit wealth or children, but only one who comes to Allah with a sound heart.', reference: 'Surah Ash-Shu\'ara · 26:88-89' },
  { arabic: 'وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ أَصْحَابُ الْجَنَّةِ', translation: 'And those who believe and do righteous deeds — those are the companions of Paradise.', reference: 'Surah Al-Baqarah · 2:82' },
  { arabic: 'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ', translation: 'And the Hereafter is better for you than the first life.', reference: 'Surah Ad-Duha · 93:4' },
  { arabic: 'كُلُّ مَنْ عَلَيْهَا فَانٍ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ', translation: 'Everyone upon it will perish, and there will remain the Face of your Lord, Owner of Majesty and Honor.', reference: 'Surah Ar-Rahman · 55:26-27' },
  { arabic: 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ', translation: 'So which of the favors of your Lord would you deny?', reference: 'Surah Ar-Rahman · 55:13' },
  { arabic: 'وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّكَ لَن تَخْرِقَ الْأَرْضَ وَلَن تَبْلُغَ الْجِبَالَ طُولًا', translation: 'And do not walk upon the earth exultantly. Indeed, you will never tear the earth apart, nor will you reach the mountains in height.', reference: 'Surah Al-Isra · 17:37' },
  { arabic: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا', translation: 'And your Lord has decreed that you not worship except Him, and to parents, good treatment.', reference: 'Surah Al-Isra · 17:23' },
  { arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', translation: 'My Lord, have mercy upon them as they brought me up when I was small.', reference: 'Surah Al-Isra · 17:24' },
  { arabic: 'وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ', translation: 'And lower to them the wing of humility out of mercy.', reference: 'Surah Al-Isra · 17:24' },
  { arabic: 'وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ', translation: 'And give the relative his right, and also the poor and the traveler.', reference: 'Surah Al-Isra · 17:26' },
  { arabic: 'وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَىٰ عُنُقِكَ وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ', translation: 'And do not make your hand tied to your neck, nor extend it completely and find yourself blameworthy.', reference: 'Surah Al-Isra · 17:29' },
  { arabic: 'إِنَّ الْمُبَذِّرِينَ كَانُوا إِخْوَانَ الشَّيَاطِينِ', translation: 'Indeed, the wasteful are brothers of the devils.', reference: 'Surah Al-Isra · 17:27' },
  { arabic: 'وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ ۖ نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ', translation: 'And do not kill your children for fear of poverty. We provide for them and for you.', reference: 'Surah Al-Isra · 17:31' },
  { arabic: 'وَقُل رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ', translation: 'And say: My Lord, cause me to enter a truthful entrance and to exit a truthful exit.', reference: 'Surah Al-Isra · 17:80' },
  { arabic: 'إِنَّ قَارُونَ كَانَ مِن قَوْمِ مُوسَىٰ فَبَغَىٰ عَلَيْهِمْ', translation: 'Indeed, Qarun was from the people of Moses, but he tyrannized them.', reference: 'Surah Al-Qasas · 28:76' },
  { arabic: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ', translation: 'But seek, through that which Allah has given you, the home of the Hereafter.', reference: 'Surah Al-Qasas · 28:77' },
  { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ', translation: 'O you who have believed, avoid much negative assumption. Indeed, some assumption is sin.', reference: 'Surah Al-Hujurat · 49:12' },
  { arabic: 'وَلَا تَجَسَّسُوا وَلَا يَغْتَب بَّعْضُكُم بَعْضًا', translation: 'And do not spy or backbite each other.', reference: 'Surah Al-Hujurat · 49:12' },
  { arabic: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا', translation: 'O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another.', reference: 'Surah Al-Hujurat · 49:13' },
  { arabic: 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ', translation: 'And I did not create the jinn and mankind except to worship Me.', reference: 'Surah Adh-Dhariyat · 51:56' },
  { arabic: 'وَمَا مِن إِلَٰهٍ إِلَّا اللَّهُ', translation: 'And there is no deity except Allah.', reference: 'Surah Ali \'Imran · 3:62' },
  { arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ', translation: 'He is Allah, other than whom there is no deity, Knower of the unseen and the witnessed.', reference: 'Surah Al-Hashr · 59:22' },
  { arabic: 'هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ', translation: 'He is Allah, the Creator, the Originator, the Fashioner; to Him belong the best names.', reference: 'Surah Al-Hashr · 59:24' },
  { arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۞ اللَّهُ الصَّمَدُ', translation: 'Say: He is Allah, the One. Allah, the Eternal Refuge.', reference: 'Surah Al-Ikhlas · 112:1-2' },
  { arabic: 'وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۞ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ', translation: 'So whoever does an atom\'s weight of good will see it, and whoever does an atom\'s weight of evil will see it.', reference: 'Surah Az-Zalzalah · 99:7-8' },
  { arabic: 'وَالضُّحَىٰ ۞ وَاللَّيْلِ إِذَا سَجَىٰ ۞ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ', translation: 'By the morning brightness, and by the night when it covers — your Lord has not forsaken you, nor has He detested you.', reference: 'Surah Ad-Duha · 93:1-3' },
  { arabic: 'أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ ۞ وَوَجَدَكَ ضَالًّا فَهَدَىٰ ۞ وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ', translation: 'Did He not find you an orphan and give you shelter? And He found you lost and guided you. And He found you poor and made you self-sufficient.', reference: 'Surah Ad-Duha · 93:6-8' },
  { arabic: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۞ وَوَضَعْنَا عَنكَ وِزْرَكَ', translation: 'Did We not expand for you your breast? And We removed from you your burden.', reference: 'Surah Ash-Sharh · 94:1-2' },
  { arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۞ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', translation: 'In the name of Allah, the Most Gracious, the Most Merciful. All praise is due to Allah, Lord of the worlds.', reference: 'Surah Al-Fatihah · 1:1-2' },
  { arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', translation: 'It is You we worship and You we ask for help.', reference: 'Surah Al-Fatihah · 1:5' },
  { arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', translation: 'Guide us to the straight path.', reference: 'Surah Al-Fatihah · 1:6' },
]

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export async function QuranVerse() {
  const tz = await getUserTimezone()
  const today = getLocalDate(tz)
  const verse = VERSES[getDayOfYear(today) % VERSES.length]

  return (
    <div className="rounded-2xl border border-white/8 bg-[#141414] p-4">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-3.5 h-3.5 text-gold" />
        <span className="text-[10px] font-semibold text-white/40 tracking-widest uppercase">Verse of the Day</span>
      </div>

      <p
        dir="rtl"
        className="text-base text-white/85 leading-[2.2] mb-3 font-light text-right"
        style={{ fontFamily: 'serif' }}
      >
        {verse.arabic}
      </p>

      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent mb-3" />

      <p className="text-[11px] text-white/50 leading-relaxed italic mb-2.5">
        &ldquo;{verse.translation}&rdquo;
      </p>

      <p className="text-[11px] text-gold/55 font-semibold">{verse.reference}</p>
    </div>
  )
}
