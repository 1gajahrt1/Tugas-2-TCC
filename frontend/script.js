const API = "http://localhost:3000/api/notes";

loadNotes();

function loadNotes() {

    fetch(API)
        .then(res => res.json())
        .then(data => {

            let html = "";

            data.forEach(note => {

                html += `
                <div class="note">
                    <h3>${note.judul}</h3>

                    <p>${note.isi}</p>

                    <button onclick="editNote(${note.id},
                    '${note.judul}',
                    '${note.isi}')">
                    Edit
                    </button>

                    <button onclick="deleteNote(${note.id})">
                    Hapus
                    </button>
                </div>
                `;
            });

            document.getElementById("notes").innerHTML = html;
        });
}

function saveNote() {

    const id = document.getElementById("noteId").value;

    const judul = document.getElementById("judul").value;

    const isi = document.getElementById("isi").value;

    const data = {
        judul,
        isi
    };

    if(id){

        fetch(API + "/" + id,{
            method:'PUT',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })
        .then(()=>{

            resetForm();
            loadNotes();

        });

    }else{

        fetch(API,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })
        .then(()=>{

            resetForm();
            loadNotes();

        });

    }
}

function editNote(id,judul,isi){

    document.getElementById("noteId").value=id;
    document.getElementById("judul").value=judul;
    document.getElementById("isi").value=isi;
}

function deleteNote(id){

    fetch(API+"/"+id,{
        method:'DELETE'
    })
    .then(()=>{
        loadNotes();
    });
}

function resetForm(){

    document.getElementById("noteId").value="";
    document.getElementById("judul").value="";
    document.getElementById("isi").value="";
}