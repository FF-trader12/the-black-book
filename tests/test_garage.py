"""Paragi Motors and the Paragi Circuit: the garage, the cars, the track, the lake and driving ship in the bundle,
the page loads the driving styles, the cars have no real brand names or downloaded assets, and the presence
heartbeat only passes on a clean car record."""
import re
from pathlib import Path

import pytest

import paragi_hq
from paragi import create_app
from paragi_hq import people

ROOT = Path(__file__).resolve().parents[1]
FRONT = ROOT / "paragi_hq/frontend"
BUNDLE = (ROOT / "paragi_hq/static/palace/palace.js").read_text()
NEW = {n: (FRONT / n).read_text() for n in ("cars.js", "estate.js", "drive.js", "workshop.js", "jet.js")}


@pytest.fixture
def admin(monkeypatch):
    monkeypatch.setenv("ADMIN_USERNAME", "boss")
    monkeypatch.setenv("ADMIN_PASSWORD", "boss-password-1")
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    monkeypatch.delenv("PARAGI_DEMO", raising=False)
    app = create_app({"TESTING": True, "SESSION_COOKIE_SECURE": False})
    paragi_hq.init_app(app)
    c = app.test_client()
    with c.session_transaction() as s:
        s["admin"] = True
    return c


def test_garage_track_and_driving_are_in_the_built_bundle():
    for text in ("PARAGI MOTORS", "PARAGI CIRCUIT", "PARAGI GRAND PRIX", "Paragi Vento V12", "Paragi Saetta", "Paragi Nera GT",
                 "Get out", "Cockpit", "Chase view", "pl_best_lap"):
        assert text in BUNDLE, text + " missing from the built bundle: run paragi_hq/frontend/build.sh"


def test_palace_wires_in_the_estate_once():
    src = (FRONT / "palace.js").read_text()
    assert src.count("makeEstate(") == 1 and src.count("makeDrive(") == 1
    # built before the Palace merges its meshes, so the walls can be read as solid for the cars
    assert src.index("ESTATE = makeEstate(") < src.index("const merged = mergeStatic();")
    assert "DRIVE.tick(dt)" in src and "ESTATE.build()" in src


def test_page_loads_the_driving_styles(admin):
    html = admin.get("/hq/?view=palace").get_data(as_text=True)
    assert "palace/drive.css" in html
    assert admin.get("/hq/static/palace/drive.css").status_code == 200


def test_no_real_car_brands_and_nothing_downloaded():
    brands = re.compile(r"lamborghini|ferrari|porsche|mclaren|bugatti|aventador|hurac|revuelto|countach|murci", re.I)
    for name, src in NEW.items():
        assert not brands.search(src), name
        assert "http://" not in src and "https://" not in src, name + " must not load anything from another site (CSP is 'self' only)"
        assert ".glb" not in src and ".gltf" not in src and ".mp3" not in src and ".ogg" not in src, name


def test_sounds_are_made_in_code_with_a_mute():
    d = NEW["drive.js"]
    assert "AudioContext" in d and "createOscillator" in d and "pl_car_sound" in d


def test_moving_parts_are_flagged_so_they_are_not_merged():
    assert "car.userData.dyn = 1" in NEW["cars.js"]


def test_presence_passes_only_a_clean_car():
    assert people.clean_car(None) is None
    assert people.clean_car({"m": "tank"}) is None
    c = people.clean_car({"m": "vento", "p": "Verde Mantis<script>", "x": 99999, "z": -5, "h": 1.2, "v": 300, "extra": "x"})
    assert c == {"m": "vento", "p": "", "x": 800.0, "z": -5.0, "h": 1.2, "v": 120.0, "k": ""}
    assert people.clean_car({"m": "nera", "k": "3121326"})["k"] == "3121326"
    for bad in ("31213260", "abc", "3121326\n", 3121326, "<b>1234</b>"):
        assert people.clean_car({"m": "nera", "k": bad})["k"] == ""


def test_heartbeat_shares_my_car_with_everyone_else(tmp_path):
    store = people.Store(str(tmp_path / "p.json"))
    people.heartbeat(store, "sam", "Sam", "team", {"char": "chairman", "x": 300, "z": 10, "car": {"m": "saetta", "p": "Rosso Corsa", "x": 300, "z": 10, "h": 0, "v": 40}})
    out = people.heartbeat(store, "boss", "Boss", "owner", {"char": "chairman"})
    sam = [p for p in out["people"] if p["name"] == "Sam"][0]
    assert sam["car"]["m"] == "saetta" and sam["x"] == 300


def test_workshop_ships_with_upgrades_saved_per_person():
    w = NEW["workshop.js"]
    assert "PARAGI WORKSHOP" in BUNDLE and "Upgrade this car" in BUNDLE
    assert "pl_garage_" in w and "meName" in w  # each login keeps its own garage
    for part in ("Paint", "Wheels", "Brake calipers", "Aero kit", "Suspension", "Exhaust", "Engine", "Tyres"):
        assert part in w
    assert "buildWorkshop" in NEW["estate.js"] and "swapCar" in NEW["estate.js"]
    assert "disposeCar" in NEW["cars.js"]  # an old car's own meshes are freed when it is rebuilt
    # upgrades change the drive: engine stage, tyres and the exhaust's pops
    d = NEW["drive.js"]
    assert "U.eng" in d and "U.tyre" in d and "EX * " in d
    # other people see your build through the kit code
    assert "k: shop.kit(car)" in d and "decodeKit(c.k)" in d


def test_drive_css_has_the_workshop_panel():
    css = (ROOT / "paragi_hq/static/palace/drive.css").read_text()
    assert ".dv-shop{" in css and ".dv-chip" in css and "body.in-shop" in css


def test_private_jet_airfield_and_flight_ship():
    j = NEW["jet.js"]
    assert "PARAGI AVIATION" in BUNDLE and "Board the Paragi jet" in BUNDLE
    assert "buildAirfield" in NEW["estate.js"] and "AIRFIELD" in NEW["estate.js"]
    assert "export function buildJet" in j and "export function makeJet" in j
    assert "AudioContext" in j  # the turbine sound is made in code
    assert "userData.dyn = 1" in j  # it moves, so it must not be merged into the static batches
    d = NEW["drive.js"]
    assert "jet.tick(" in d and "jet.presence()" in d


def test_presence_passes_a_clean_jet_record():
    c = people.clean_car({"m": "jet", "x": 9999, "z": -50, "y": 99999, "h": 1, "a": 5, "b": -5, "v": 400, "evil": "<x>"})
    assert c == {"m": "jet", "p": "", "x": 4000.0, "z": -50.0, "y": 3000.0, "h": 1.0, "a": 1.2, "b": -1.2, "v": 120.0, "k": ""}


def test_scenery_and_textures_scale_with_quality():
    e = NEW["estate.js"]
    assert "buildScenery" in e and "QLEVEL" in e
    assert "QLEVEL" in (FRONT / "palace.js").read_text().split("makeEstate({", 1)[1].split("})", 1)[0]
    assert "bumpMap" in e  # asphalt, concrete and hangar metal catch the light
    assert "clearcoatNormalMap" in NEW["cars.js"]  # orange peel in the clear coat, metallic flake in the paint
