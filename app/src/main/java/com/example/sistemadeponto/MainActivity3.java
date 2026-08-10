package com.example.sistemadeponto;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.google.firebase.Timestamp;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.firestore.FirebaseFirestore;
import com.google.firebase.firestore.Query;
import com.google.firebase.firestore.QueryDocumentSnapshot;

import java.text.SimpleDateFormat;
import java.util.Date;

public class MainActivity3 extends AppCompatActivity {

    TextView historico;
    Button ocorrencia;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main3);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });

        historico = (TextView) findViewById(R.id.historico);
        ocorrencia = (Button) findViewById(R.id.ocorrencia);

        FirebaseFirestore db = FirebaseFirestore.getInstance();
        FirebaseUser user = FirebaseAuth.getInstance().getCurrentUser();

        historico.setText("");

        if(user != null){

            db.collection("users")
                    .document(user.getUid())
                    .collection("pontos")
                    .orderBy("data", Query.Direction.DESCENDING)
                    .get()
                    .addOnCompleteListener(task -> {
                        if(task.isSuccessful()){

                            String ultimodia = "";

                            for(QueryDocumentSnapshot doc : task.getResult()){
                                Timestamp timestamp = doc.getTimestamp("data");

                                Date date = timestamp.toDate();

                                SimpleDateFormat sdfD = new SimpleDateFormat("dd/MM/yyyy");
                                SimpleDateFormat sdfH = new SimpleDateFormat("HH:mm");

                                String dia = sdfD.format(date);
                                String hora = sdfH.format(date);

                                if(!dia.equals(ultimodia)){
                                    historico.append("-------------------------------");
                                    historico.append("\n" + dia + "\n");

                                    ultimodia = dia;
                                }

                                historico.append("\n" +hora +"\n");
                            }
                        }
                    });
        }

        ocorrencia.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                startActivity(new Intent(MainActivity3.this,MainActivity4.class));
            }
        });

    }
}