"""Test of the Pakistan matcher (countries/pakistan-match.json) and the Pakistan content screens (openmuseum.py).

  python3 scripts/test_pakistan_match.py        # offline, a second or two; exit code 1 when a case fails

Each case: (expected tier, or None when it must be withdrawn; the record's fields). Records marked "real" repeat the wording of
published records of the Met, Penn and Cleveland; the others are made up. No listed organisation is named here.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from openmuseum import country_match, withhold_extra

C = [
 # place: today's Pakistan, whatever country the label names
 ("place", dict(culture=["Pakistan (ancient region of Gandhara)"], title=["Head of a Bodhisattva"])),                     # real, Met
 ("place", dict(culture=["Pakistan (Northwest Frontier Province, probably Swat Valley)"])),                               # real, Met
 ("place", dict(culture=["Pakistan (ancient region of Gandhara) or Afghanistan"])),                                       # real, Met
 ("place", dict(culture=["India (Jammu & Kashmir, ancient kingdom of Kashmir) or Pakistan"])),                            # real, Met
 ("place", dict(culture=["Indian, Rajasthan or Lahore"])),                                                                # real, Met
 ("place", dict(culture=["Indian, Balochistan (modern-day Pakistan)"])),                                                  # real, Met
 ("place", dict(place=["India,Chanhu-Daro"], culture=["Harappan"])),                                                      # real, Penn
 ("place", dict(place=["West Pakistan,Kot-Diji"])),                                                                       # real, Penn
 ("place", dict(place=["Swat Valley (uncertain),Gandhara"], culture=["Buddhist"])),                                       # real, Penn
 ("place", dict(place=["Near East,Pakistan (uncertain)"])),                                                               # real, Penn
 ("place", dict(place=["Indus Region"], culture=["Damb Sadaat"])),                                                        # real, Met
 ("place", dict(place=["India, Lahore"], title=["Carpet"])),
 ("place", dict(place=["India", "Punjab", "Lahore"], culture=["Mughal"])),
 ("place", dict(place=["British India", "Peshawar"], title=["Copper tray"])),
 ("place", dict(place=["Mooltan, Punjab, India"], title=["Glazed tile"])),
 ("place", dict(place=["Hyderabad, Sind, India"], title=["Lacquered box"])),
 ("place", dict(place=["Hyderabad", "Sindh"], title=["Sword"])),
 ("place", dict(place=["Kurrachee, India"])),
 ("place", dict(culture=["India, Thatta"], title=["Tile panel"])),
 ("place", dict(place=["Swat"], title=["Carved wooden column"])),
 ("place", dict(culture=["Kalash"], title=["Headdress (kupas)"])),
 ("place", dict(place=["Kalat, Baluchistan"])),
 ("place", dict(place=["Hunza"])),
 ("place", dict(place=["Gilgit, Kashmir, India"])),
 ("place", dict(place=["Azad Kashmir"])),
 ("place", dict(place=["Taxila, Punjab, India"], title=["Coin"])),
 ("place", dict(culture=["Mohenjo-daro"], title=["Seal impression"])),
 ("place", dict(place=["Dir District, North-West Frontier Province"])),
 ("place", dict(place=["Chiniot"], title=["Carved door"])),
 ("place", dict(place=["Quetta"], title=["Footed bowl"])),
 ("place", dict(place=["لاہور"])),
 ("place", dict(culture=["Gandhara"], place=["Sahri Bahlol"])),
 # culture and region: shared words with no foreign place
 ("culture", dict(culture=["Gandhara"], title=["Standing Buddha"])),
 ("culture", dict(place=["Gandhara"], culture=["Kushan"])),
 ("culture", dict(place=["India"], culture=["Gandhara"], title=["Relief"])),
 ("culture", dict(place=["Northwest India, Gandhara region"])),
 ("culture", dict(culture=["Indian, Sindh"], title=["Gun"])),                                                             # real, Met
 ("culture", dict(culture=["Indian, Sind"], title=["Powder flask"])),                                                     # real, Met
 ("culture", dict(place=["India,Sindh"], culture=["Indian"])),                                                            # real, Penn
 ("culture", dict(place=["Baluchistan, India"], title=["Necklace"])),
 ("culture", dict(culture=["Pathan"], title=["Knife"])),
 ("culture", dict(culture=["Indus Valley Civilization"], title=["Seal"])),
 ("culture", dict(culture=["Mughal"], title=["Dagger"])),
 ("region", dict(place=["Punjab"], title=["Phulkari"])),
 ("region", dict(culture=["Kashmir"], title=["Shawl"])),
 ("region", dict(place=["North-West India"], title=["Coin"])),
 ("region", dict(place=["British India"], title=["Medal"])),
 ("culture", dict(culture=["Islamic", "Mughal"], title=["Leaf from Five Poems"], text=["made for Akbar at Lahore, India"])),
 ("culture", dict(place=["Gandhara,Buddhist Temple"], culture=["Buddhist"])),                                             # real, Penn
 (None, dict(culture=["Islamic", "Mughal"], title=["Portrait of a prince"], text=["painted in India in the 17th century"])),
 # the title alone
 ("depicts", dict(title=["View of the Badshahi Mosque, Lahore"], context=["British"])),
 ("depicts", dict(place=["England"], title=["The Khyber Pass"])),
 ("depicts", dict(culture=["India, Punjab Hills"], title=["Portrait of Maharaja Ranjit Singh"])),
 ("title-culture", dict(title=["Gandhara Buddha"])),
 ("text", dict(title=["Schaal"], text=["Gemaakt in Lahore"], allow_text=True)),
 # shared words beside a foreign place
 (None, dict(place=["Afghanistan"], culture=["Gandhara"], title=["Head of a Buddha"])),
 (None, dict(culture=["Afghanistan, Gandhara, Hadda"])),
 (None, dict(culture=["Gandhara"], title=["Head from Hadda"])),
 (None, dict(culture=["Afghanistan or Pakistan, Gandhara, probably Hadda"])),
 (None, dict(place=["Bamiyan"], culture=["Gandhara"])),
 (None, dict(culture=["India (Mathura)"], title=["Gandhara style head"])),
 (None, dict(culture=["India (Punjab Hills, Kangra)"])),                                                                  # real, Met
 (None, dict(place=["India,Punjab\\, India,Haryana,Hisar"], culture=["Indian,Bishnoi"])),                                 # real, Penn
 (None, dict(place=["India,Kashmir"], culture=["Indian"])),                                                               # real, Penn
 (None, dict(culture=["India (Jammu and Kashmir, ancient kingdom of Kashmir)"])),                                         # real, Met
 (None, dict(place=["Srinagar, Kashmir"], title=["Shawl"])),
 (None, dict(place=["Ladakh"])),
 (None, dict(place=["Srinagar, Kashmir"], title=["Boats on the Jhelum"])),
 (None, dict(place=["India,Walki"], culture=["Harappan"])),                                                               # real, Penn
 (None, dict(place=["India"], culture=["Harappan"])),                                                                     # real, Penn
 (None, dict(place=["Amritsar, Punjab"], title=["Phulkari"])),
 (None, dict(place=["India"], culture=["Mughal"], title=["Akbar hunting"])),
 (None, dict(place=["Agra"], culture=["Mughal"])),
 (None, dict(place=["Iran"], culture=["Baluch"], title=["Prayer rug"])),
 (None, dict(place=["Afghanistan"], culture=["Baluch people"], title=["Rug"])),
 (None, dict(place=["Kandahar, Afghanistan"], culture=["Pashtun"])),
 (None, dict(place=["Gujarat, India"], culture=["Sindhi"])),
 (None, dict(culture=["Kushan"], title=["Coin"])),
 (None, dict(place=["Bahrain,Ras Qala'a"], culture=["Indus"])),                                                           # real, Penn
 (None, dict(place=["Hyderabad, Deccan"], title=["Bidri ware"])),
 (None, dict(place=["Hyderabad, India"])),
 # East Pakistan and today's Bangladesh
 (None, dict(place=["East Pakistan"])),
 (None, dict(place=["Dacca, Pakistan"], title=["Muslin sari"])),
 # false friends
 (None, dict(title=["The Lahore Gate, Kabul"])),                                                                          # real, Wellcome
 (None, dict(title=['The "Lahore Gate of the Palace"'], place=["Delhi"])),                                                # real, Wellcome
 (None, dict(title=["Kashmir: the Sind river above Sonamarg"], topics=["Kashmir, Vale of (India)"])),                     # real, Wellcome
 (None, dict(place=["Lahore, Virginia"], title=["Quilt"])),
 (None, dict(title=["SWAT team helmet"], place=["Los Angeles"])),
 (None, dict(title=["Fly swatter"], place=["United States"])),
 (None, dict(title=["Attock Oil share certificate"], place=["London"])),
 (None, dict(place=["Bela, Hungary"])),
 (None, dict(title=["Béla Bartók"], culture=["Hungarian"])),
 (None, dict(place=["Kalat Sherqat, Iraq"], culture=["Assyrian"])),
 (None, dict(title=["Wreck of the RMS Quetta"], place=["Australia"])),
 (None, dict(title=["Northwest Frontier trading post"], place=["Minnesota"])),
 (None, dict(culture=["Lower Niger Bronze Industry"], place=["Nigeria"])),                                                # real, Met
 (None, dict(title=["Evening dress of cashmere"], culture=["American"])),
 (None, dict(title=["Punjab"], culture=["French"], text=["block-printed wallpaper"])),
 (None, dict(title=["Portret van de heer Jansen"])),
 (None, dict(title=["Wir sind da"], culture=["German"])),
 (None, dict(title=["Tea bowl"], text=["compared with bowls from Peshawar"])),
]

# (title, text, kind, expected image_withheld or None, expected human_remains)
S = [
 ("Ascension of the Prophet on Buraq", "", "poster", "depicts-prophet-or-companion", False),
 ("Folio from a Hamzanama", "opaque watercolor", "painting", "depicts-prophet-or-companion", False),
 ("Truck panel with Burraq", "", "painting", "depicts-prophet-or-companion", False),
 ("Hazrat Ali with a lion", "", "print", "depicts-prophet-or-companion", False),
 ("Refugees crossing the border, 1947", "", "gelatin silver photograph", "photograph-of-victims-refugees-or-detainees", False),
 ("Afridi prisoners at Jamrud", "", "albumen photograph", "photograph-of-victims-refugees-or-detainees", False),
 ("Field hospital, Quetta", "wounded men after the earthquake", "photograph", "photograph-of-victims-refugees-or-detainees", False),
 ("The execution of twelve mutineers at Peshawar", "", "wood engraving", "picture-of-violence-or-refugees", True),
 ("Burial 12, Harappa", "human skeleton", "photograph", "photograph-of-human-remains", True),
 ("Skull from Mehrgarh", "", "specimen", None, True),
 ("Fossil skull of Sivapithecus", "Miocene fossil", "photograph", None, False),
 ("Babur Entertains in Sultan Ibrahim Lodi's Palace", "", "painting", None, False),                                        # real, Smithsonian
 ("Standing Buddha", "schist", "sculpture", None, False),
 ("Shrine of Shah Rukn-i Alam, Multan", "", "photograph", None, False),
 ("Leaf from a Qur'an", "ink on paper", "manuscript", None, False),
 ("Phulkari", "silk on cotton", "textile", None, False),
]


def main():
    bad = 0
    for want, f in C:
        got = country_match("pakistan", **f)
        if got["tier"] != want or got["keep"] != (want is not None):
            bad += 1; print("FAIL want", want, "got", got["tier"], got["terms"], got["reason"], "|", f)
    for title, text, kind, want, remains in S:
        got = withhold_extra("pakistan", title, text, kind)
        if got.get("image_withheld") != want or bool(got.get("human_remains")) != remains:
            bad += 1; print("FAIL screen want", want, remains, "got", got, "|", title)
    print(f"{len(C)} matcher cases, {len(S)} screen cases, {bad} failed")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
