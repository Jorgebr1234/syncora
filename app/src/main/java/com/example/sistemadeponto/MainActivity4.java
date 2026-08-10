package com.example.sistemadeponto;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Toast;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.google.firebase.Timestamp;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.firestore.FirebaseFirestore;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

public class MainActivity4 extends AppCompatActivity {

    EditText data,motivo;
    Button enviar;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main4);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });

        data = (EditText) findViewById(R.id.data);
        motivo = (EditText) findViewById(R.id.motivo);
        enviar = (Button) findViewById(R.id.enviar);


        enviar.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {

                String motivoD = motivo.getText().toString();

                String dataD = data.getText().toString();
                SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy");
                Date date = null;

                try{
                    date = sdf.parse(dataD);
                } catch (ParseException e) {
                    e.printStackTrace();
                }

                Timestamp timestamp = new Timestamp(date);

                FirebaseFirestore db = FirebaseFirestore.getInstance();
                FirebaseUser user = FirebaseAuth.getInstance().getCurrentUser();

                Map<String, Object> ocorrencia = new HashMap<>();
                ocorrencia.put("data",timestamp);
                ocorrencia.put("motivo",motivoD);

                db.collection("users")
                        .document(user.getUid())
                        .collection("ocorrencias")
                        .add(ocorrencia);

                Toast.makeText(MainActivity4.this,"Envidado com sucesso", Toast.LENGTH_SHORT).show();

                startActivity(new Intent(MainActivity4.this,MainActivity2.class));

            }
        });

    }
}